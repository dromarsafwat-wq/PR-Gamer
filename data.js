/* Shared IndexedDB repositories and authorization guards. */

/* Firebase-primary migration helpers. IndexedDB stays as the offline cache.
   Legacy account/password documents are intentionally excluded: credentials
   are owned by Firebase Authentication. */
const CLOUD_CACHE_KEY = 'megaSchool:firebase-primary:';
const CLOUD_KEY_PATHS = { classes: 'classId', students: 'studentId', attendance: 'recordId', archivedTerms: 'id', incidents: 'id', auditLogs: 'id', rules: 'id', teachers: 'teacherId', subjects: 'id', parents: 'id', grades: 'id', timetable: 'id', activities: 'id', notifications: 'id', messages: 'id', achievements: 'id', exams: 'id', examAttempts: 'id' };
const CLOUD_RETRY_KEY = 'megaSchool:firebase-sync-retry';

function cloudCacheKey(schoolId) { return `${CLOUD_CACHE_KEY}${schoolId}`; }
function isCloudPrimary(schoolId = currentUser?.schoolId) { return !currentUser?.isGuest && !!schoolId && localStorage.getItem(cloudCacheKey(schoolId)) === 'enabled'; }

function readFirebaseSyncQueue() {
    try {
        const queue = JSON.parse(localStorage.getItem(CLOUD_RETRY_KEY) || '[]');
        return Array.isArray(queue) ? queue : [];
    } catch (error) {
        console.error('Unable to read Firebase sync retry queue', error);
        return [];
    }
}

function updateFirebaseSyncStatus() {
    const status = document.getElementById('firebaseSyncStatus');
    const message = document.getElementById('firebaseSyncMessage');
    const retryButton = document.getElementById('firebaseSyncRetryButton');
    if (!status || !message || !retryButton) return;
    const pending = readFirebaseSyncQueue().filter(item => item.schoolId === currentUser?.schoolId);
    status.style.display = pending.length ? 'flex' : 'none';
    message.textContent = pending.length
        ? `${pending.length} تغيير${pending.length === 1 ? '' : 'ات'} محفوظ محليًا ولم تتم مزامنته مع Firebase.`
        : '';
    retryButton.disabled = !navigator.onLine || !pending.length;
}

function queueFirebaseSyncRetry(storeName, key, schoolId) {
    if (!['schools', ...CLOUD_STORES].includes(storeName) || !['string', 'number'].includes(typeof key)) return;
    const queue = readFirebaseSyncQueue();
    const alreadyQueued = queue.some(item => item.storeName === storeName
        && item.schoolId === schoolId && JSON.stringify(item.key) === JSON.stringify(key));
    if (!alreadyQueued) queue.push({ storeName, key, schoolId });
    try {
        localStorage.setItem(CLOUD_RETRY_KEY, JSON.stringify(queue.slice(-500)));
    } catch (error) {
        console.error('Unable to persist Firebase sync retry entry', error);
    }
    updateFirebaseSyncStatus();
}

function removeFirebaseSyncRetry(storeName, key, schoolId) {
    const queue = readFirebaseSyncQueue().filter(item => !(item.storeName === storeName
        && item.schoolId === schoolId && JSON.stringify(item.key) === JSON.stringify(key)));
    try {
        localStorage.setItem(CLOUD_RETRY_KEY, JSON.stringify(queue));
    } catch (error) {
        console.error('Unable to update Firebase sync retry queue', error);
    }
    updateFirebaseSyncStatus();
}

async function getLocalSchoolRecordsForCloud(school) {
    const records = {};
    for (const storeName of window.megaSchoolCloud.stores) {
        const all = await dbOperation(storeName, 'readonly', store => store.getAll()) || [];
        records[storeName] = all.filter(record => record.schoolId === school.schoolId || record.schoolName === school.schoolName);
    }
    return records;
}

async function refreshLocalCloudCache(schoolId) {
    const cloud = window.megaSchoolCloud;
    if (!cloud || !db || !schoolId) return;
    const school = await cloud.readSchool(schoolId);
    if (!school) return;
    await dbOperation('schools', 'readwrite', store => store.put(school));
    for (const storeName of cloud.stores) {
        if (!db.objectStoreNames.contains(storeName)) continue;
        const records = await cloud.readStore(schoolId, storeName);
        for (const record of records) {
            delete record.__cloudId;
            const key = CLOUD_KEY_PATHS[storeName];
            if (key && record[key] !== undefined) await dbOperation(storeName, 'readwrite', store => store.put(record));
        }
    }
}

async function activateFirebaseForCurrentSchool() {
    if (!currentUser?.schoolId || !['system_manager', 'administrator'].includes(currentUser.accountType)) return false;
    const cloud = window.megaSchoolCloud;
    if (!cloud || !window.megaSchoolFirebase?.auth?.currentUser) return false;
    const school = await dbOperation('schools', 'readonly', store => store.get(currentUser.schoolName));
    if (!school || school.schoolId !== currentUser.schoolId) return false;
    const cloudSchool = await cloud.readSchool(school.schoolId);
    // Provisioning the first Firebase manager creates a minimal school record.
    // It is not a completed data migration until cloudMigratedAt is present.
    if (cloudSchool?.cloudMigratedAt || localStorage.getItem(cloudCacheKey(school.schoolId)) === 'enabled') {
        await refreshLocalCloudCache(school.schoolId);
        localStorage.setItem(cloudCacheKey(school.schoolId), 'enabled');
        return true;
    }
    const localRecords = await getLocalSchoolRecordsForCloud(school);
    if (!confirm('توجد بيانات محلية لهذه المدرسة. سيتم تنزيل نسخة احتياطية أولاً ثم رفع البيانات إلى Firebase. هل تريد المتابعة؟')) return false;
    await createBackup();
    await cloud.writeSchool(school, localRecords);
    localStorage.setItem(cloudCacheKey(school.schoolId), 'enabled');
    showToast('تم نقل بيانات المدرسة إلى Firebase بنجاح');
    return true;
}

async function mirrorCacheWriteToFirebase(storeName, key, { quiet = false } = {}) {
    if (currentUser?.isGuest) return;
    if (!isCloudPrimary() || key === undefined || key === null) return;
    const record = await dbOperation(storeName, 'readonly', store => store.get(key));
    if (!record || (record.schoolId && record.schoolId !== currentUser.schoolId)
        || (!record.schoolId && record.schoolName !== currentUser.schoolName)) return;
    try {
        if (storeName === 'schools') {
            await window.megaSchoolCloud.writeSchool(record, {});
            removeFirebaseSyncRetry(storeName, key, currentUser.schoolId);
            return;
        }
        if (!window.megaSchoolCloud?.stores.includes(storeName)) return;
        await window.megaSchoolCloud.writeRecord(currentUser.schoolId, storeName, key, {
            ...record,
            schoolId: currentUser.schoolId
        });
        removeFirebaseSyncRetry(storeName, key, currentUser.schoolId);
    } catch (error) {
        console.error(`Firebase sync failed for ${storeName}/${key}`, error);
        queueFirebaseSyncRetry(storeName, key, currentUser.schoolId);
        if (!quiet) showToast('تم حفظ التغيير على هذا الجهاز، لكن تعذرت مزامنته مع Firebase. استخدم «إعادة المحاولة» عند عودة الاتصال.', 'warning');
    }
}

async function retryFirebaseSync() {
    if (!currentUser?.schoolId || !isCloudPrimary()) return;
    const pending = readFirebaseSyncQueue().filter(item => item.schoolId === currentUser.schoolId);
    if (!pending.length) {
        updateFirebaseSyncStatus();
        return;
    }
    if (!navigator.onLine) {
        updateFirebaseSyncStatus();
        showToast('لا يوجد اتصال بالإنترنت. ستظل التغييرات محفوظة محليًا.', 'warning');
        return;
    }
    for (const item of pending) {
        await mirrorCacheWriteToFirebase(item.storeName, item.key, { quiet: true });
    }
    const remaining = readFirebaseSyncQueue().filter(item => item.schoolId === currentUser.schoolId).length;
    updateFirebaseSyncStatus();
    showToast(remaining
        ? `تمت إعادة المحاولة، وما زال هناك ${remaining} تغيير غير متزامن.`
        : 'تمت مزامنة التغييرات المعلقة مع Firebase.');
}

window.retryFirebaseSync = retryFirebaseSync;
window.updateFirebaseSyncStatus = updateFirebaseSyncStatus;
window.addEventListener('online', () => { void retryFirebaseSync(); });
window.addEventListener('offline', updateFirebaseSyncStatus);

async function dbOperation(storeName, mode, operation) {
            if (!db) return null;
            try {
                const transaction = db.transaction([storeName], mode);
                const store = transaction.objectStore(storeName);
                const request = operation(store);
                return await new Promise((resolve) => {
                    request.onsuccess = () => {
                        const result = request.result;
                        if (mode === 'readwrite') mirrorCacheWriteToFirebase(storeName, result);
                        resolve(result);
                    };
                    request.onerror = () => resolve(null);
                });
            } catch (e) {
                console.error(e);
                return null;
            }
        }

        // Shared, school-scoped data access. Uses IndexedDB indexes when present
        // and retains the final filter for older records created before migration.
        async function getSchoolRecords(storeName, schoolName = currentUser?.schoolName) {
            if (!db || !schoolName) return [];
            try {
                const transaction = db.transaction([storeName], 'readonly');
                const store = transaction.objectStore(storeName);
                const request = store.indexNames.contains('schoolName')
                    ? store.index('schoolName').getAll(schoolName)
                    : store.getAll();
                const records = await new Promise(resolve => {
                    request.onsuccess = () => resolve(request.result || []);
                    request.onerror = () => resolve([]);
                });
                return records.filter(record => record.schoolName === schoolName);
            } catch (error) {
                console.error(error);
                return [];
            }
        }

        async function getSchoolStudents(schoolName = currentUser?.schoolName) {
            return getSchoolRecords('students', schoolName);
        }

        function requireRole(...roles) {
            const options = typeof roles[roles.length - 1] === 'object' ? roles.pop() : {};
            if (hasRole(...roles)) return true;
            showToast(options.message || 'لا تملك الصلاحية المطلوبة', 'error');
            return false;
        }

        function requireSchoolRole(...roles) {
            const options = typeof roles[roles.length - 1] === 'object' ? roles.pop() : {};
            if (!currentUser?.schoolName) {
                showToast(options.message || 'بيانات المدرسة غير مكتملة', 'error');
                return false;
            }
            return requireRole(...roles, options);
        }

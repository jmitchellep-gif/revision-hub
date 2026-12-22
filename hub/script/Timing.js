/* Times 30 made-up students opening Cosmos, then saving, at the same moment. Only the Sheet's owner can run it, and only as addresses ending @example.test.
   Open the web app's link with ?time=1 in three tabs: Google lets one page run ten calls at once. Each run adds 30 rows to CosmosLog, dated 1970 so they change nothing anyone sees. */

function timing_(e) { return !!(e && e.parameter && e.parameter.time); }

/** The made-up students who have done some work: a row for one who never has would make them look as if they had. */
function api_timeWho() {
  ownerOnly_();
  copies_();
  return students_().filter(function (s) { return s.email.slice(-TEST_DOMAIN.length) === TEST_DOMAIN && studentLog_(s.email).last; }).map(function (s) { return s.email; });
}

/** One made-up student's call. Returns when Google started and finished it. */
function api_time(kind, email) {
  var from = Date.now();
  ownerOnly_();
  if (String(email).slice(-TEST_DOMAIN.length) !== TEST_DOMAIN) throw new Error('Made-up students only.');
  if (kind === 'open') api_start(email);      // reading the Sheet, as every student did before 23 Dec
  else if (kind === 'ready') { if (!ready_(email)) throw new Error('Not ready.'); }      // from the copies, as students do now
  else {
    var id = Utilities.getUuid(), me = cacheGet_(FORMAT + 'me:' + email), r;
    if (!me) throw new Error('Not ready.');
    r = save_([{ id: id, t: 1000, type: 'profile', story: true }], { student: me.student });      // the same steps as a signed-in student's save
    if (r.saved.indexOf(id) < 0) throw new Error('Turned down: ' + JSON.stringify(r).slice(0, 80));
  }
  return { from: from, to: Date.now() };
}

/** Each tab hands in its calls and gets back everyone's for that run. */
function api_timed(run, tab, calls) {
  ownerOnly_();
  var c = CacheService.getScriptCache(), k = 'time:' + Number(run), lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var all = JSON.parse(c.get(k) || '{}');
    if (calls) { all[String(tab)] = calls; c.put(k, JSON.stringify(all), 3600); }
    return all;
  } finally { lock.releaseLock(); }
}

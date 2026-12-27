"""Auto backup — data zaya na ho.

Roz ka backup timestamp wali file mein save hota hai, aakhri
BACKUP_KEEP (14) backup rakhe jate hain, purane khud hat jate hain
taake jagah na bhare. Asal launch par Firestore ka export bhi isi
hisse se hoga. Secret token backup mein kabhi nahi jata.
"""
import glob
import json
import os
import time

from . import config, server_log, store


def list_backups():
    """Maujooda backup files, nayi se purani tartib mein."""
    pattern = os.path.join(config.BACKUP_DIR, "trustsell-backup-*.json")
    files = sorted(glob.glob(pattern), reverse=True)
    return [{"file": os.path.basename(f), "bytes": os.path.getsize(f)}
            for f in files]


def _prune():
    """Aakhri BACKUP_KEEP se purane backup hata do."""
    pattern = os.path.join(config.BACKUP_DIR, "trustsell-backup-*.json")
    files = sorted(glob.glob(pattern), reverse=True)
    removed = 0
    for old in files[config.BACKUP_KEEP:]:
        try:
            os.remove(old)
            removed += 1
        except OSError:
            pass
    return removed


def run_backup():
    os.makedirs(config.BACKUP_DIR, exist_ok=True)
    stamp = time.strftime("%Y-%m-%d-%H%M%S")
    path = os.path.join(config.BACKUP_DIR, f"trustsell-backup-{stamp}.json")
    data = store.snapshot()
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
    removed = _prune()
    server_log.log_event("backup_saved", ads=len(data["ads"]),
                         purane_hataye=removed)
    return {"ok": True, "status": "saved", "path": path,
            "ads": len(data["ads"]), "purane_hataye": removed,
            "kul_backup": len(list_backups())}

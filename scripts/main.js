// NDT: xep thu tu cac the so do. Moi ban the chi lam mot lan, nen sau do nguoi choi tu them, tu xep lai duoc.
// Ban 2 xoa het the cu: bo moi the ngoai THU_TU khoi danh sach va khoi cac so do luu trong may.
// Chi go the, khong xoa so do nao. Danh sach truoc khi xoa luu o cai dat "ndt-the-cu".
var BAN_THE = 2;
var THU_TU = ["\u0110i map", "H\u1eadu c\u1ea7n", "\u0110\u1ea7u game", "N\u00ean d\u00f9ng", "S\u1ea3n xu\u1ea5t", "\u0110i\u1ec7n", "Qu\u00e2n", "Ph\u00f2ng th\u1ee7", "Ph\u00f3ng", "\u0110\u00e1p", "Core ph\u00f3ng", "Ti\u1ec7n \u00edch", "Mini", "Kh\u00f4ng kho", "Gh\u00e9p g\u00f3c", "Xa core", "Wireless", "T\u1ef1 \u0111\u00e0o", "H\u1ea3i qu\u00e2n", "C\u1ee1 l\u1edbn", "Core 5x5", "B\u1ea3n zin", "C\u1ea7u th\u01b0\u1eddng", "C\u1ee7a s\u1ebfp", "Vi\u1ec7t h\u00f3a, c\u1ea3i ti\u1ebfn", "S\u01b0u t\u1ea7m", "\uf82f", "\uf835", "\uf836", "\uf82e", "\uf82d", "\uf82c", "\uf829", "\uf82a", "\uf834", "\uf833", "\uf832", "\uf831", "\uf82b", "\uf826", "\uf825", "\uf863", "\uf66b", "\uf876", "\uf871", "\uf877", "\uf7f6", "\uf7f1", "\uf7f0", "\uf7ef", "\uf7f5", "\uf7f4", "\uf800", "\uf7fe", "\uf7fa", "\uf7f9", "\uf7fb", "\uf7ed", "\uf7ec", "\uf805", "\uf804", "\uf803", "\uf856", "\uf85a", "\uf855", "\uf7be", "\uf7e6", "\uf898", "\uf869", "\uf868", "\uf867", "\uf7e4"];

function xepThe() {
    if (Core.settings.getInt("ndt-ban-the", 0) >= BAN_THE) return;
    var laMoi = new ObjectSet();
    THU_TU.forEach(t => { laMoi.add(t); });

    var saoLuu = [];
    Core.settings.getJson("schematic-tags", Seq, java.lang.String, () => new Seq()).each(t => { saoLuu.push(String(t)); });
    var banGhi = {the: saoLuu, soDo: {}};

    var dung = new ObjectSet();
    Vars.schematics.all().each(s => {
        var thua = [];
        s.labels.each(l => {
            if (laMoi.contains(String(l))) dung.add(String(l));
            else thua.push(String(l));
        });
        // so do cua mod khac thi khong sua duoc tep, de nguyen
        if (thua.length == 0 || s.mod != null) return;
        banGhi.soDo[String(s.name())] = thua;
        thua.forEach(t => { s.labels.remove(t); });
        s.save();
    });

    var moi = new Seq();
    THU_TU.forEach(t => { if (dung.contains(t)) moi.add(t); });

    Core.settings.put("ndt-the-cu", JSON.stringify(banGhi));
    Core.settings.putJson("schematic-tags", java.lang.String, moi);
    Reflect.set(SchematicsDialog, Vars.ui.schematics, "tags", moi);
    Core.settings.put("ndt-ban-the", new java.lang.Integer(BAN_THE));
}

Events.on(ClientLoadEvent, () => {
    Core.app.post(() => {
        try {
            xepThe();
        } catch (e) {
            Log.err("NDT: khong xep duoc the so do: " + e);
        }
    });
});

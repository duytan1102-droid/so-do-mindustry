// NDT: xep thu tu cac the so do, moi ban the chi lam mot lan nen nguoi choi van tu xep lai duoc.
// Chi bo the cu cua NDT khi khong con so do nao dung; the nguoi choi tu tao luon duoc giu.
var BAN_THE = 1;
var THU_TU = ["\u0110i map", "H\u1eadu c\u1ea7n", "\u0110\u1ea7u game", "N\u00ean d\u00f9ng", "S\u1ea3n xu\u1ea5t", "\u0110i\u1ec7n", "Qu\u00e2n", "Ph\u00f2ng th\u1ee7", "Ph\u00f3ng", "\u0110\u00e1p", "Core ph\u00f3ng", "Ti\u1ec7n \u00edch", "Mini", "Kh\u00f4ng kho", "Gh\u00e9p g\u00f3c", "Xa core", "Wireless", "T\u1ef1 \u0111\u00e0o", "H\u1ea3i qu\u00e2n", "C\u1ee1 l\u1edbn", "Core 5x5", "B\u1ea3n zin", "C\u1ea7u th\u01b0\u1eddng", "C\u1ee7a s\u1ebfp", "Vi\u1ec7t h\u00f3a, c\u1ea3i ti\u1ebfn", "S\u01b0u t\u1ea7m", "\uf82f", "\uf835", "\uf836", "\uf82e", "\uf82d", "\uf82c", "\uf829", "\uf82a", "\uf834", "\uf833", "\uf832", "\uf831", "\uf82b", "\uf826", "\uf825", "\uf863", "\uf66b", "\uf876", "\uf871", "\uf877", "\uf7f6", "\uf7f1", "\uf7f0", "\uf7ef", "\uf7f5", "\uf7f4", "\uf800", "\uf7fe", "\uf7fa", "\uf7f9", "\uf7fb", "\uf7ed", "\uf7ec", "\uf805", "\uf804", "\uf803", "\uf856", "\uf85a", "\uf855", "\uf7be", "\uf7e6", "\uf898", "\uf869", "\uf868", "\uf867", "\uf7e4"];
var THE_CU = ["B\u0103ng chuy\u1ec1n", "C\u1ea7u l\u01b0\u1ee3ng t\u1eed", "C\u1ee1 nh\u1ee1", "D\u1ec5 d\u00f9ng", "Mini d\u00ednh core", "Ph\u1ee5 tr\u1ee3", "Qu\u00e2n T5", "Silicon", "Than ch\u00ec", "Th\u1ee7y tinh", "\uf790", "\uf7bd", "\uf7c3", "\uf7f8", "\uf837", "\uf854", "\uf857", "\uf859", "\uf85e", "\uf866", "\uf86e", "\uf872", "\uf87c"];

function xepThe() {
    if (Core.settings.getInt("ndt-ban-the", 0) >= BAN_THE) return;
    var dang = Core.settings.getJson("schematic-tags", Seq, java.lang.String, () => new Seq());
    var dung = new ObjectSet();
    Vars.schematics.all().each(s => s.labels.each(l => { dung.add(String(l)); }));

    var moi = new Seq();
    THU_TU.forEach(t => { if (dung.contains(t)) moi.add(t); });
    dang.each(t => {
        var ten = String(t);
        if (moi.contains(ten)) return;
        if (!dung.contains(ten) && THE_CU.indexOf(ten) >= 0) return;
        moi.add(ten);
    });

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

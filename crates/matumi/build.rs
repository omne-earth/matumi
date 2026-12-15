//! The inventory compiled into the core: every entry's file of inventory/worldlets and inventory/worldlikes (each
//! folder in its names' order, worldlets first), as the engine takes it — the same file's name in both refused.

use std::{env, fs, path::Path};

fn main() {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("inventory");
    println!("cargo:rerun-if-changed={}", root.display());
    let mut seen = std::collections::BTreeSet::new();
    let mut out = String::from("/// The inventory as shipped: each entry's file's name and its text.\npub const SHIPPED: &[(&str, &str)] = &[\n");
    for kind in ["worldlets", "worldlikes"] {
        let dir = root.join(kind);
        println!("cargo:rerun-if-changed={}", dir.display());
        let mut names: Vec<String> = fs::read_dir(&dir)
            .map(|d| d.filter_map(|e| e.ok()).map(|e| e.file_name().to_string_lossy().into_owned()).filter(|f| f.ends_with(".hcl")).collect())
            .unwrap_or_default();
        names.sort();
        for f in names {
            assert!(seen.insert(f.clone()), "inventory: {f} is in both worldlets and worldlikes");
            let at = dir.join(&f);
            println!("cargo:rerun-if-changed={}", at.display());
            out += &format!("    ({f:?}, include_str!({:?})),\n", at.display().to_string());
        }
    }
    out += "];\n";
    fs::write(Path::new(&env::var("OUT_DIR").unwrap()).join("inventory.rs"), out).unwrap();
}

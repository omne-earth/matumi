use super::*;

const SHED: &str = r##"
worldlet "shed" {
  about = "A shed: a box of its width, its roof's colour"
  core  = "sculta"
  input "width" {
    default = 2
    about   = "metres"
  }
  input "roof" { default = "#884422" }
  pipe = <<PIPE
shed = box(${width}, ${width / 2}, 2) | mat("roof", color="${roof}")
PIPE
}
"##;

fn inv() -> BTreeMap<String, Worldlet> {
    inventory(&[("shed.hcl".into(), SHED.into())]).unwrap()
}

#[test]
fn a_things_inputs_are_filled_into_its_worldlets_pipe() {
    let w = resolve("w.hcl", r#"
sky "day" { sun_elevation = 40 }
thing "a" {
  worldlet = "shed"
  at       = [1, -2]
  with     = { width = 6 }
}
thing "b" { worldlet = "shed" }
"#, &inv()).unwrap();
    assert_eq!(w.sky.as_ref().unwrap().sun_elevation, 40.0);
    assert_eq!(w.things[0].pipe.trim(), "shed = box(6, 3, 2) | mat(\"roof\", color=\"#884422\")");
    assert_eq!(w.things[0].at, [1.0, -2.0]);
    assert_eq!(w.things[0].core, "sculta");
    // (exported by its worldlet's name, none said)
    assert_eq!(w.things[0].export, "shed");
    // the defaults where nothing is said
    assert_eq!(w.things[1].pipe.trim(), "shed = box(2, 1, 2) | mat(\"roof\", color=\"#884422\")");
    assert_eq!(w.things[1].at, [0.0, 0.0]);
}

#[test]
fn what_is_not_known_is_an_error_naming_where() {
    let e = |src: &str| resolve("w.hcl", src, &inv()).unwrap_err().message;
    assert!(e(r#"thing "a" { worldlet = "hut" }"#).contains("\"hut\" is not a worldlet of the inventory (it has: shed; or write it a pipe of its own)"));
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  with = { height = 3 }\n}").contains("has no input \"height\" (it has: width, roof)"));
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  colour = \"red\"\n}").contains("thing \"a\": no attribute \"colour\" here"));
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  at = [1]\n}").contains("thing \"a\".at: [x, z]"));
    assert!(e(r#"cloud "c" { }"#).contains("cloud: a world holds sky, ground, land, water, cliffs, roads, snow, growth, thing and avatar blocks alone"));
    assert!(e("thing \"a\" { worldlet = \"shed\" }\nthing \"a\" { worldlet = \"shed\" }").contains("another thing has its name"));
    // the parser's own, with where
    assert!(e("thing \"a\" {\n  worldlet = \n}").contains("2:") || e("thing \"a\" {\n  worldlet = \n}").contains("line"));
}

#[test]
fn an_inventory_is_held_to_its_own_rules() {
    let e = |src: &str| inventory(&[("x.hcl".into(), src.into())]).unwrap_err().message;
    assert!(e("worldlet \"w\" {\n  about = \"\"\n  core = \"clay\"\n  pipe = \"\"\n}").contains("\"clay\" is not a core"));
    assert!(e("worldlet \"w\" {\n  about = \"\"\n  core = \"sculta\"\n}").contains("its pipe, please"));
    assert!(e(r#"worldlet "w" {
  about = ""
  core  = "sculta"
  pipe  = "${size}"
}"#).contains("worldlet \"w\".pipe"));
    let two = inventory(&[("a.hcl".into(), SHED.into()), ("b.hcl".into(), SHED.into())]).unwrap_err().message;
    assert!(two.contains("another worldlet or worldlike has its name"));
}

#[test]
fn a_plan_says_what_is_added_changed_and_taken_away() {
    let inv = inv();
    let a = resolve("a.hcl", r#"
thing "keep" { worldlet = "shed" }
thing "move" { worldlet = "shed" }
thing "grow" { worldlet = "shed" }
thing "gone" { worldlet = "shed" }
"#, &inv).unwrap();
    let b = resolve("b.hcl", r#"
sky "day" { }
thing "keep" { worldlet = "shed" }
thing "move" {
  worldlet = "shed"
  at       = [5, 5]
}
thing "grow" {
  worldlet = "shed"
  with     = { width = 4 }
}
thing "new" { worldlet = "shed" }
"#, &inv).unwrap();
    let p: Vec<(String, String, String)> = plan(&a, &b).into_iter().map(|c| (c.op.to_string(), c.name, c.changed.join(","))).collect();
    assert_eq!(p, vec![
        ("+".into(), "day".into(), "".into()),
        ("~".into(), "move".into(), "at".into()),
        ("~".into(), "grow".into(), "with".into()),
        ("+".into(), "new".into(), "".into()),
        ("-".into(), "gone".into(), "".into()),
    ]);
    assert!(plan(&b, &b).is_empty());
}

#[test]
fn the_catalogue_says_each_worldlet_and_its_inputs() {
    let c = catalog(&inv());
    assert_eq!(c[0]["name"], "shed");
    assert_eq!(c[0]["core"], "sculta");
    assert_eq!(c[0]["inputs"][0]["name"], "width");
    assert_eq!(c[0]["inputs"][0]["default"], 2);
    assert_eq!(c[0]["inputs"][0]["about"], "metres");
}

#[test]
fn the_page_gets_json_either_way() {
    let files = serde_json::json!({ "shed.hcl": SHED }).to_string();
    let ok: Value = serde_json::from_str(&resolve_world("w.hcl", r#"thing "a" { worldlet = "shed" }"#, &files)).unwrap();
    assert_eq!(ok["ok"], true);
    assert_eq!(ok["value"]["things"][0]["name"], "a");
    let bad: Value = serde_json::from_str(&resolve_world("w.hcl", r#"thing "a" { worldlet = "hut" }"#, &files)).unwrap();
    assert_eq!(bad["ok"], false);
    assert_eq!(bad["problem"]["file"], "w.hcl");
}

#[test]
fn an_input_with_options_takes_one_of_them() {
    let src = r##"
worldlet "tree" {
  about = "A tree"
  core  = "rootcause"
  input "species" {
    default = "scots_pine"
    options = ["scots_pine", "silver_birch"]
  }
  pipe = "t = tree(\"${species}\")"
}
"##;
    let inv = inventory(&[("tree.hcl".into(), src.into())]).unwrap();
    let w = resolve("w.hcl", "thing \"a\" {\n  worldlet = \"tree\"\n  with = { species = \"silver_birch\" }\n}", &inv).unwrap();
    assert_eq!(w.things[0].pipe, "t = tree(\"silver_birch\")");
    let e = resolve("w.hcl", "thing \"a\" {\n  worldlet = \"tree\"\n  with = { species = \"oak\" }\n}", &inv).unwrap_err().message;
    assert!(e.contains("with.species: \"oak\" is not one of \"tree\"'s (\"scots_pine\", \"silver_birch\")"), "{e}");
    // a default that is not one of them: the worldlet's own error
    let bad = src.replace("default = \"scots_pine\"", "default = \"oak\"");
    assert!(inventory(&[("tree.hcl".into(), bad)]).unwrap_err().message.contains("its default \"oak\" is not one of its options"));
    // the catalogue says them
    assert_eq!(catalog(&inv)[0]["inputs"][0]["options"][1], "silver_birch");
}

const HILLS: &str = r##"
worldlike "hills" {
  about  = "Rolling hills"
  aspect = "land"
  core   = "rootcause"
  export = "land"
  input "relief" { default = 0.5 }
  pipe = "land = hills(relief=${relief})"
}
"##;

#[test]
fn a_world_names_its_land_a_worldlike_and_a_plan_says_it() {
    let inv = inventory(&[("shed.hcl".into(), SHED.into()), ("hills.hcl".into(), HILLS.into())]).unwrap();
    let a = resolve("a.hcl", "land \"vale\" {\n  worldlike = \"hills\"\n}\nthing \"s\" { worldlet = \"shed\" }", &inv).unwrap();
    assert_eq!(a.aspects[0].aspect, "land");
    assert_eq!(a.aspects[0].pipe, "land = hills(relief=0.5)");
    assert_eq!(a.aspects[0].export, "land");
    let b = resolve("b.hcl", "land \"vale\" {\n  worldlike = \"hills\"\n  with = { relief = 0.9 }\n}\nthing \"s\" { worldlet = \"shed\" }", &inv).unwrap();
    let p: Vec<(String, String, String)> = plan(&a, &b).into_iter().map(|c| (c.op.to_string(), c.kind.to_string(), c.changed.join(","))).collect();
    assert_eq!(p, vec![("~".into(), "land".into(), "with".into())]);
    let none = resolve("c.hcl", "thing \"s\" { worldlet = \"shed\" }", &inv).unwrap();
    assert_eq!(plan(&a, &none)[0].op, "-");
    // each in its place: a worldlike is no thing, a worldlet no land; a world has one land
    let e = |src: &str| resolve("w.hcl", src, &inv).unwrap_err().message;
    assert!(e("thing \"h\" { worldlet = \"hills\" }").contains("\"hills\" is not a worldlet of the inventory (it has: shed; or write it a pipe of its own)"));
    assert!(e("land \"l\" { worldlike = \"shed\" }").contains("\"shed\" is not a worldlike of the land in the inventory (it has: hills)"));
    assert!(e("land \"l\" { worldlike = \"hills\" }\nland \"m\" { worldlike = \"hills\" }").contains("a world has one land"));
    // a worldlike says its aspect, one of them
    let bad = HILLS.replace("aspect = \"land\"", "aspect = \"lava\"");
    assert!(inventory(&[("h.hcl".into(), bad)]).unwrap_err().message.contains("\"lava\" is not an aspect"));
    // and the catalogue says which is which
    let c = catalog(&inv);
    assert!(c.as_array().unwrap().iter().any(|w| w["name"] == "hills" && w["kind"] == "worldlike" && w["aspect"] == "land"));
    assert!(c.as_array().unwrap().iter().any(|w| w["name"] == "shed" && w["kind"] == "worldlet"));
}

const SKIES_AND_RIVERS: &str = r##"
worldlike "clouds" {
  about  = "Clouds and the sun"
  aspect = "sky"
  core   = "rootcause"
  export = "sky"
  input "cover" { default = 0.5 }
  pipe = "sky = clouds(cover=${cover})"
}
worldlike "rivers" {
  about  = "Rivers on the land"
  aspect = "water"
  core   = "rootcause"
  export = "water"
  pipe = "water = rivers(terrain=\"land\")"
}
"##;

#[test]
fn a_sky_is_said_plainly_or_by_a_worldlike_and_water_lies_on_a_land() {
    let inv = inventory(&[("hills.hcl".into(), HILLS.into()), ("more.hcl".into(), SKIES_AND_RIVERS.into())]).unwrap();
    let w = resolve("w.hcl", "land \"l\" { worldlike = \"hills\" }\nwater \"w\" { worldlike = \"rivers\" }\nsky \"s\" {\n  worldlike = \"clouds\"\n  with = { cover = 0.8 }\n}", &inv).unwrap();
    assert!(w.sky.is_none());
    let kinds: Vec<&str> = w.aspects.iter().map(|a| a.aspect.as_str()).collect();
    assert_eq!(kinds, vec!["land", "water", "sky"]);
    assert_eq!(w.aspects[2].pipe, "sky = clouds(cover=0.8)");
    let e = |src: &str| resolve("w.hcl", src, &inv).unwrap_err().message;
    assert!(e("water \"w\" { worldlike = \"rivers\" }").contains("water \"w\": lies on the land — a land block, please"));
    assert!(e("sky \"s\" {\n  worldlike = \"clouds\"\n  color = \"#fff\"\n}").contains("its worldlike says its sun and colour"));
    assert!(e("sky \"s\" { worldlike = \"rivers\" }").contains("\"rivers\" is not a worldlike of the sky"));
    assert!(e("sky \"s\" { color = \"#fff\" }\nsky \"t\" { worldlike = \"clouds\" }").contains("a world has one sky"));
}

#[test]
fn a_world_has_one_avatar_and_a_plan_says_it() {
    let w = resolve("w.hcl", r#"
avatar "guide" {
  body    = "Someone_01"
  at      = [0.5, 3]
  turn    = 30
  gesture = "wave"
}
"#, &inv()).unwrap();
    let a = w.avatar.as_ref().unwrap();
    assert_eq!((a.name.as_str(), a.body.as_str(), a.at, a.turn, a.gesture.as_deref()), ("guide", "Someone_01", [0.5, 3.0], 30.0, Some("wave")));
    // its body is required; one avatar a world; no attribute it does not know
    let e = resolve("w.hcl", "avatar \"guide\" { at = [0, 0] }\n", &inv()).unwrap_err();
    assert!(e.message.contains("its body, please"), "{}", e.message);
    let e = resolve("w.hcl", "avatar \"a\" { body = \"x\" }\navatar \"b\" { body = \"x\" }\n", &inv()).unwrap_err();
    assert!(e.message.contains("a world has one avatar"), "{}", e.message);
    let e = resolve("w.hcl", "avatar \"a\" { size = 2 }\n", &inv()).unwrap_err();
    assert!(e.message.contains("no attribute \"size\""), "{}", e.message);
    // a plan: added, changed (what), taken away
    let moved = resolve("w.hcl", "avatar \"guide\" {\n  body = \"Someone_01\"\n  at   = [1, 1]\n}\n", &inv()).unwrap();
    let p = plan(&World::default(), &w);
    assert_eq!((p[0].op, p[0].kind, p[0].name.as_str()), ("+", "avatar", "guide"));
    let p = plan(&w, &moved);
    assert_eq!((p[0].op, p[0].changed.clone()), ("~", vec!["at".to_string(), "turn".into(), "gesture".into()]));
    let p = plan(&w, &World::default());
    assert_eq!((p[0].op, p[0].kind), ("-", "avatar"));
}

#[test]
fn a_thing_may_have_a_pipe_of_its_own() {
    let w = resolve("w.hcl", "thing \"boat\" {\n  pipe = <<PIPE\nboat = box(3, 1.2, 0.5) | shell(0.06)\nPIPE\n  at   = [4, 9]\n}\nthing \"oak\" {\n  core = \"rootcause\"\n  pipe = \"oak = tree(\\\"oak\\\")\"\n}\n", &inv()).unwrap();
    let b = &w.things[0];
    assert_eq!((b.worldlet.as_str(), b.core.as_str(), b.export.as_str(), b.at), ("", "sculta", "boat", [4.0, 9.0]));
    assert_eq!(b.pipe.trim(), "boat = box(3, 1.2, 0.5) | shell(0.06)");
    assert_eq!((w.things[1].core.as_str(), w.things[1].export.as_str()), ("rootcause", "oak"));
    // a worldlet or a pipe, not both; with is a worldlet's; a core that is one; a pipe of a size
    let e = |src: &str| resolve("w.hcl", src, &inv()).unwrap_err().message;
    assert!(e("thing \"x\" {\n  worldlet = \"shed\"\n  pipe     = \"x = box(1,1,1)\"\n}\n").contains("not both"));
    assert!(e("thing \"x\" {\n  pipe = \"x = box(1,1,1)\"\n  with = { width = 2 }\n}\n").contains("not both"));
    assert!(e("thing \"x\" {\n  pipe = \"x = box(1,1,1)\"\n  core = \"clay\"\n}\n").contains("is not a core"));
    assert!(e("thing \"x\" {\n  worldlet = \"shed\"\n  core     = \"sculta\"\n}\n").contains("core is for a pipe of its own"));
    assert!(e(&format!("thing \"x\" {{ pipe = \"{}\" }}\n", "a".repeat(MAX_PIPE + 1))).contains("at most"));
    assert!(e("thing \"x\" { at = [0, 0] }\n").contains("or a pipe of its own"));
    // a plan says its pipe changed
    let after = resolve("w.hcl", "thing \"boat\" {\n  pipe = \"boat = box(4, 1.2, 0.5)\"\n  at   = [4, 9]\n}\n", &inv()).unwrap();
    let before = resolve("w.hcl", "thing \"boat\" {\n  pipe = \"boat = box(3, 1.2, 0.5)\"\n  at   = [4, 9]\n}\n", &inv()).unwrap();
    let p = plan(&before, &after);
    assert_eq!((p[0].op, p[0].changed.clone()), ("~", vec!["pipe".to_string()]));
}

#[test]
fn a_thing_stands_on_another_raised_tilted_sized_and_moving() {
    let src = "thing \"home\" { worldlet = \"shed\" }\nthing \"vane\" {\n  worldlet = \"shed\"\n  on       = \"home\"\n  lift     = 0.5\n  tilt     = [0, 10]\n  scale    = 0.5\n  spin     = 45\n  bob      = 0.2\n}\n";
    let w = resolve("w.hcl", src, &inv()).unwrap();
    let v = &w.things[1];
    assert_eq!((v.on.as_deref(), v.lift, v.tilt, v.scale, v.spin, v.bob), (Some("home"), 0.5, [0.0, 10.0], 0.5, 45.0, 0.2));
    assert_eq!((w.things[0].on.as_deref(), w.things[0].scale), (None, 1.0));
    let e = |src: &str| resolve("w.hcl", src, &inv()).unwrap_err().message;
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  on       = \"nowhere\"\n}\n").contains("no thing \"nowhere\""));
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  on       = \"b\"\n}\nthing \"b\" {\n  worldlet = \"shed\"\n  on       = \"a\"\n}\n").contains("on itself"));
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  scale    = 0\n}\n").contains("above 0"));
    assert!(e("thing \"a\" {\n  worldlet = \"shed\"\n  tilt     = [1]\n}\n").contains("two numbers of degrees"));
    // a plan says how it changed
    let moved = resolve("w.hcl", &src.replace("spin     = 45", "spin     = 90").replace("lift     = 0.5", "lift     = 1"), &inv()).unwrap();
    let p = plan(&w, &moved);
    assert_eq!((p[0].op, p[0].changed.clone()), ("~", vec!["lift".to_string(), "motion".into()]));
}

#[test]
fn every_aspect_but_the_land_lies_on_it_and_an_aspect_may_have_a_pipe_of_its_own() {
    let inv = inventory(&[("shed.hcl".into(), SHED.into()), ("hills.hcl".into(), HILLS.into()), ("skies.hcl".into(), SKIES_AND_RIVERS.into())]).unwrap();
    let e = |src: &str| resolve("w.hcl", src, &inv).unwrap_err().message;
    // cliffs, roads and snow are aspects as water and growth are: each lies on a land
    for aspect in ["cliffs", "roads", "snow", "growth"] {
        assert!(e(&format!("{aspect} \"x\" {{\n  pipe = \"{aspect} = made()\"\n}}")).contains(&format!("{aspect} \"x\": lies on the land")));
    }
    // a pipe of its own: taken as written, its core the terrain-and-nature one, bound by the aspect's word
    let w = resolve("w.hcl", "land \"l\" {\n  pipe = \"land = uplift_ridge(size=64)\"\n}\nsnow \"s\" {\n  pipe = \"snow = snow_field(terrain=\\\"land\\\")\"\n}\nsky \"k\" {\n  pipe = \"sky = neural_clouds(coverage=0.3)\"\n}", &inv).unwrap();
    let said: Vec<(&str, &str, &str, &str)> = w.aspects.iter().map(|a| (a.aspect.as_str(), a.worldlike.as_str(), a.core.as_str(), a.export.as_str())).collect();
    assert_eq!(said, vec![("land", "", "rootcause", "land"), ("snow", "", "rootcause", "snow"), ("sky", "", "rootcause", "sky")]);
    assert_eq!(w.aspects[0].pipe, "land = uplift_ridge(size=64)");
    // a worldlike or a pipe, not both; a sky one way of its three
    assert!(e("land \"l\" {\n  worldlike = \"hills\"\n  pipe = \"land = x()\"\n}").contains("a worldlike (with its inputs) or a pipe of its own, not both"));
    assert!(e("sky \"s\" {\n  pipe = \"sky = x()\"\n  color = \"#fff\"\n}").contains("one of them"));
    assert!(e("land \"l\" { pipe = \"\" }").contains("land \"l\".pipe: its shape, at most"));
    // a plan says a pipe changed
    let v = resolve("v.hcl", "land \"l\" {\n  pipe = \"land = uplift_ridge(size=96)\"\n}\nsnow \"s\" {\n  pipe = \"snow = snow_field(terrain=\\\"land\\\")\"\n}\nsky \"k\" {\n  pipe = \"sky = neural_clouds(coverage=0.3)\"\n}", &inv).unwrap();
    let p = plan(&w, &v);
    assert_eq!(p.len(), 1);
    assert_eq!((p[0].op, p[0].kind, p[0].changed.clone()), ("~", "land", vec!["pipe".to_string()]));
}

#[test]
fn a_thing_is_being_made_or_made_and_a_plan_says_which() {
    let inv = inv();
    let a = resolve("a.hcl", "thing \"s\" {\n  worldlet = \"shed\"\n  state = \"creating\"\n}\nthing \"t\" { worldlet = \"shed\" }", &inv).unwrap();
    assert_eq!((a.things[0].state.as_str(), a.things[1].state.as_str()), ("creating", "created"));
    let b = resolve("b.hcl", "thing \"s\" {\n  worldlet = \"shed\"\n  state = \"created\"\n}\nthing \"t\" { worldlet = \"shed\" }", &inv).unwrap();
    let p = plan(&a, &b);
    assert_eq!(p.len(), 1);
    assert_eq!((p[0].op, p[0].name.as_str(), p[0].changed.clone()), ("~", "s", vec!["state".to_string()]));
    let e = resolve("e.hcl", "thing \"s\" {\n  worldlet = \"shed\"\n  state = \"half\"\n}", &inv).unwrap_err().message;
    assert!(e.contains("thing \"s\".state: \"half\" is not a state (one of: creating, created)"));
    // (a world said before there were states: every thing of it made)
    let old: World = serde_json::from_str(&serde_json::to_string(&b).unwrap().replace(",\"state\":\"created\"", "")).unwrap();
    assert!(old.things.iter().all(|t| t.state == "created"));
}

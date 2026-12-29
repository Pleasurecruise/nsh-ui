//! `Icon` in a headless engine, in the dark appearance: its color outside
//! the library's parts, inside a button and a badge, and from a class;
//! how wide its lines are, a spinner's with them; and the set it is drawn
//! from.

mod common;

use std::{
    collections::HashMap,
    sync::{Arc, Mutex},
};

use common::{dark, start_dark, stroke};
use nsh_core::{
    Color, MountItem, Size as Viewport,
    canvas::{CanvasOp, Num},
    prelude::*,
};
use nsh_engine::EngineConfig;
use nsh_testing::Headless;
use nsh_ui::{
    IconName, ScopeTokens, badge, button, components::badge::BADGE_DEFAULT_FOREGROUND, icon,
    spinner, theme::semantic, theme_scope,
};

/// An icon in a plain view, one in a button, one in a badge, and one given
/// a color by a class.
#[component]
fn Colors() -> impl IntoElement {
    view()
        .items_start()
        .gap(px(8.0))
        .child(view().child(icon().test_id("plain").name(IconName::Check)))
        .child(
            button()
                .child(icon().test_id("in-button").name(IconName::Plus))
                .child("Add"),
        )
        .child(
            badge()
                .child(icon().test_id("in-badge").name(IconName::Check))
                .child("Done"),
        )
        .child(
            view().child(
                icon()
                    .test_id("classed")
                    .name(IconName::Info)
                    .app_class(Some("text-red-500".into())),
            ),
        )
}

#[test]
fn outside_the_librarys_parts_it_is_foreground_not_black() {
    let (app, strokes) = start_dark::<Colors>();
    assert_eq!(
        stroke(&app, &strokes, "id:plain"),
        dark(semantic::FOREGROUND)
    );
}

#[test]
fn inside_a_button_or_a_badge_it_takes_their_text_color() {
    let (app, strokes) = start_dark::<Colors>();
    let in_button = stroke(&app, &strokes, "id:in-button");
    assert_eq!(in_button, dark(semantic::PRIMARY_FOREGROUND));
    assert_ne!(in_button, dark(semantic::FOREGROUND));
    assert_eq!(
        stroke(&app, &strokes, "id:in-badge"),
        dark(BADGE_DEFAULT_FOREGROUND)
    );
}

#[test]
fn a_class_color_goes_over_foreground() {
    let (app, strokes) = start_dark::<Colors>();
    assert_eq!(
        stroke(&app, &strokes, "id:classed"),
        Color::parse("oklch(63.7% 0.237 25.331)").unwrap()
    );
}

/// An icon and a spinner with the default lines, and in scopes that set
/// them.
#[component]
fn Weights() -> impl IntoElement {
    let scope = |icon_id: &'static str, spinner_id: &'static str, width: &'static str| {
        theme_scope()
            .tokens(ScopeTokens::new().set("icon-stroke-width", width))
            .child(icon().test_id(icon_id).name(IconName::Check))
            .child(spinner().test_id(spinner_id))
    };
    view()
        .items_start()
        .child(icon().test_id("icon-default").name(IconName::Check))
        .child(spinner().test_id("spinner-default"))
        .child(scope("icon-thin", "spinner-thin", "1.5"))
        .child(scope("icon-zero", "spinner-zero", "0"))
        .child(scope("icon-negative", "spinner-negative", "-1"))
}

#[test]
fn icons_and_the_spinner_draw_lines_as_wide_as_the_theme_says() {
    let config = EngineConfig {
        viewport: Viewport::new(px(800.0), px(600.0)),
        clock: nsh_engine::Clock::manual(std::time::SystemTime::now()),
        ..EngineConfig::new(nsh_testing::windowed_root::<Weights>())
    };
    let mut app = Headless::start(config).unwrap();
    let widths = Arc::new(Mutex::new(HashMap::new()));
    let seen = widths.clone();
    app.observe(move |_, batch| {
        for item in &batch.items {
            if let MountItem::Canvas { id, drawing } = item {
                let width = drawing.ops.iter().find_map(|op| match op {
                    CanvasOp::LineWidth(Num::Const(w)) => Some(*w),
                    _ => None,
                });
                seen.lock().unwrap().insert(*id, width);
            }
        }
    });
    app.first_render().unwrap();
    let width = |id: &str| widths.lock().unwrap()[&app.screen().id(id).unwrap()].unwrap();
    for (scope, units) in [
        ("default", 2.0),
        ("thin", 1.5),
        // No line, or one SVG does not take: lucide's own.
        ("zero", 2.0),
        ("negative", 2.0),
    ] {
        // Both 16 points for the 24 units.
        let points = units * 16.0 / 24.0;
        assert_eq!(width(&format!("id:icon-{scope}")), units, "{scope}");
        let spinner = width(&format!("id:spinner-{scope}"));
        assert!((spinner - points).abs() < 1e-4, "{scope}: {spinner}");
    }
}

/// An icon of each set, a line one and a shape one with thin lines, and one
/// of a set there is not.
#[component]
fn Libraries() -> impl IntoElement {
    let scope = |id: &'static str, library: &'static str, width: &'static str| {
        theme_scope()
            .tokens(
                ScopeTokens::new()
                    .set("icon-library", library)
                    .set("icon-stroke-width", width),
            )
            .child(icon().test_id(id).name(IconName::Search))
    };
    view()
        .items_start()
        .child(icon().test_id("none").name(IconName::Search))
        .child(scope("lucide", "0", "2"))
        .child(scope("tabler", "1", "2"))
        .child(scope("tabler-thin", "1", "1.5"))
        .child(scope("phosphor", "2", "2"))
        .child(scope("phosphor-thin", "2", "1.5"))
        .child(scope("remix", "3", "2"))
        .child(scope("unknown", "9", "2"))
}

#[test]
fn the_theme_chooses_the_set_icons_are_drawn_from() {
    let config = EngineConfig {
        viewport: Viewport::new(px(800.0), px(600.0)),
        clock: nsh_engine::Clock::manual(std::time::SystemTime::now()),
        ..EngineConfig::new(nsh_testing::windowed_root::<Libraries>())
    };
    let mut app = Headless::start(config).unwrap();
    let drawings = Arc::new(Mutex::new(HashMap::new()));
    let seen = drawings.clone();
    app.observe(move |_, batch| {
        for item in &batch.items {
            if let MountItem::Canvas { id, drawing } = item {
                seen.lock()
                    .unwrap()
                    .insert(*id, format!("{:?}", drawing.ops));
            }
        }
    });
    app.first_render().unwrap();
    let drawn =
        |id: &str| drawings.lock().unwrap()[&app.screen().id(&format!("id:{id}")).unwrap()].clone();
    assert_eq!(drawn("none"), drawn("lucide"));
    assert_eq!(drawn("unknown"), drawn("lucide"));
    let sets = ["lucide", "tabler", "phosphor", "remix"].map(drawn);
    for (i, a) in sets.iter().enumerate() {
        for b in &sets[i + 1..] {
            assert_ne!(a, b);
        }
    }
    // The line sets take the theme's width; a shape has the one it is.
    assert_ne!(drawn("tabler"), drawn("tabler-thin"));
    assert_eq!(drawn("phosphor"), drawn("phosphor-thin"));
}

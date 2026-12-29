//! Icons: a few of lucide's (ISC license, `icons/LICENSE-lucide.txt`), and
//! the same ones of the other sets a theme may choose (`icon-library`; each
//! set's license is beside its directory), drawn with `currentColor`, so they take the color of the text of the
//! library's part they are in (`foreground` outside every such part). Their
//! size follows `Size` (12 / 14 / 16 / 16), from the control they are in
//! when not given, and the width of their lines the theme's
//! `icon-stroke-width`.

use nsh_core::{element::ImageSrc, prelude::*};

use super::size::Size;
use crate::theme::{
    Theme, Token,
    host::host_choice,
    kind,
    semantic::{
        FOREGROUND, ICON_LIBRARY, ICON_SIZE_LG, ICON_SIZE_MD, ICON_SIZE_SM, ICON_SIZE_XS,
        ICON_STROKE_WIDTH,
    },
    theme,
};

/// The icons the library draws (lucide's names).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Default, PropEnum)]
pub enum IconName {
    /// `loader-circle`: an arc, spun for a spinner.
    #[prop(rename = "loader-circle")]
    LoaderCircle,
    /// `plus`.
    #[default]
    #[prop(rename = "plus")]
    Plus,
    /// `arrow-right`.
    #[prop(rename = "arrow-right")]
    ArrowRight,
    /// `trash-2`.
    #[prop(rename = "trash-2")]
    Trash2,
    /// `chevron-down`.
    #[prop(rename = "chevron-down")]
    ChevronDown,
    /// `check`: a checked checkbox's mark.
    #[prop(rename = "check")]
    Check,
    /// `minus`: an indeterminate checkbox's mark.
    #[prop(rename = "minus")]
    Minus,
    /// `x`: a close button's mark.
    #[prop(rename = "x")]
    X,
    /// `circle-check`: success.
    #[prop(rename = "circle-check")]
    CircleCheck,
    /// `info`: information.
    #[prop(rename = "info")]
    Info,
    /// `triangle-alert`: a warning.
    #[prop(rename = "triangle-alert")]
    TriangleAlert,
    /// `octagon-x`: an error.
    #[prop(rename = "octagon-x")]
    OctagonX,
    /// `chevron-right`: a submenu's mark, a next page.
    #[prop(rename = "chevron-right")]
    ChevronRight,
    /// `chevron-left`: a sheet's back row.
    #[prop(rename = "chevron-left")]
    ChevronLeft,
    /// `ellipsis`: an overflow menu's trigger.
    #[prop(rename = "ellipsis")]
    Ellipsis,
    /// `settings`.
    #[prop(rename = "settings")]
    Settings,
    /// `log-out`.
    #[prop(rename = "log-out")]
    LogOut,
    /// `layout-dashboard`.
    #[prop(rename = "layout-dashboard")]
    LayoutDashboard,
    /// `activity`.
    #[prop(rename = "activity")]
    Activity,
    /// `calendar`: a date picker's field.
    #[prop(rename = "calendar")]
    Calendar,
    /// `eye`: show a password (`InputGroupPasswordToggle`).
    #[prop(rename = "eye")]
    Eye,
    /// `eye-off`: a password shown, to hide again.
    #[prop(rename = "eye-off")]
    EyeOff,
    /// `search`: a search field.
    #[prop(rename = "search")]
    Search,
    /// `copy`: copy to the clipboard.
    #[prop(rename = "copy")]
    Copy,
    /// `archive`.
    #[prop(rename = "archive")]
    Archive,
    /// `download`.
    #[prop(rename = "download")]
    Download,
    /// `tag`.
    #[prop(rename = "tag")]
    Tag,
    /// `user`.
    #[prop(rename = "user")]
    User,
    /// `chevron-up`: a number input's increment with its controls at the
    /// end.
    #[prop(rename = "chevron-up")]
    ChevronUp,
    /// `folder`: a folder in a file tree.
    #[prop(rename = "folder")]
    Folder,
    /// `file`: a file in a file tree.
    #[prop(rename = "file")]
    File,
    /// `chevrons-up-down`: a select's trigger as macOS's pop-up buttons
    /// draw it (`select-trigger-icon`).
    #[prop(rename = "chevrons-up-down")]
    ChevronsUpDown,
    /// `upload`: files to choose or drop (`FileUploadDropzone`).
    #[prop(rename = "upload")]
    Upload,
}

nsh_core::static_reactive!(IconName: IconName);

/// The set the library's icons are drawn from: `icon-library`'s values, in
/// their numbers' order (public API: never renumbered). A set names its
/// icons its own way: [`IconName`]s are lucide's, whatever the set, and
/// each has the same icon in every one.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Default)]
pub enum IconLibrary {
    /// Lucide: lines with round ends.
    #[default]
    Lucide = 0,
    /// Tabler Icons: lines, a little more angular.
    Tabler = 1,
    /// Phosphor, in its regular weight.
    Phosphor = 2,
    /// Remix Icon, in its line style: square ends.
    Remix = 3,
}

host_choice!(IconLibrary => ICON_LIBRARY {
    Lucide = 0: "Lucide: lines with round ends",
    Tabler = 1: "Tabler Icons: lines, a little more angular",
    Phosphor = 2: "Phosphor, in its regular weight",
    Remix = 3: "Remix Icon, in its line style: square ends",
});

/// Each icon's file, of one name in every set's directory.
macro_rules! markups {
    ($( $name:ident => $file:literal, )*) => {
        #[cfg(test)]
        const ALL: &[IconName] = &[$( IconName::$name, )*];

        impl IconName {
            /// The SVG, lucide's.
            pub fn markup(self) -> &'static str {
                self.markup_in(IconLibrary::Lucide)
            }

            /// The SVG in `library`.
            pub fn markup_in(self, library: IconLibrary) -> &'static str {
                match library {
                    IconLibrary::Lucide => match self {
                        $( IconName::$name => include_str!(concat!("icons/", $file, ".svg")), )*
                    },
                    IconLibrary::Tabler => match self {
                        $( IconName::$name => include_str!(concat!("icons/tabler/", $file, ".svg")), )*
                    },
                    IconLibrary::Phosphor => match self {
                        $( IconName::$name => include_str!(concat!("icons/phosphor/", $file, ".svg")), )*
                    },
                    IconLibrary::Remix => match self {
                        $( IconName::$name => include_str!(concat!("icons/remix/", $file, ".svg")), )*
                    },
                }
            }
        }
    };
}

markups! {
    LoaderCircle => "loader-circle",
    Plus => "plus",
    ArrowRight => "arrow-right",
    Trash2 => "trash-2",
    ChevronDown => "chevron-down",
    Check => "check",
    Minus => "minus",
    X => "x",
    CircleCheck => "circle-check",
    Info => "info",
    TriangleAlert => "triangle-alert",
    OctagonX => "octagon-x",
    ChevronRight => "chevron-right",
    ChevronLeft => "chevron-left",
    ChevronUp => "chevron-up",
    ChevronsUpDown => "chevrons-up-down",
    Ellipsis => "ellipsis",
    Settings => "settings",
    LogOut => "log-out",
    LayoutDashboard => "layout-dashboard",
    Activity => "activity",
    Calendar => "calendar",
    Eye => "eye",
    EyeOff => "eye-off",
    Search => "search",
    Copy => "copy",
    Archive => "archive",
    Download => "download",
    Tag => "tag",
    User => "user",
    Folder => "folder",
    File => "file",
    Upload => "upload",
}

/// The icon size token of `size` (`icon-size-xs` to `-lg`).
pub fn icon_size_token(size: Size) -> Token<kind::Length> {
    size.pick(ICON_SIZE_XS, ICON_SIZE_SM, ICON_SIZE_MD, ICON_SIZE_LG)
}

/// The width of the lines in every file of the sets drawn with lines
/// (lucide's, Tabler's). The others are drawn as shapes, whose lines are as
/// wide as they are.
const DRAWN_STROKE_WIDTH: f32 = 2.0;

/// The width of icons' lines, in units of their 24-unit box
/// (`icon-stroke-width`). A theme's 0, which would leave no icon to see, or
/// a negative number, which SVG does not take, is lucide's own width.
pub(crate) fn icon_stroke_width(t: Theme) -> f32 {
    let width = t.number(ICON_STROKE_WIDTH);
    if width.is_finite() && width > 0.0 {
        width
    } else {
        DRAWN_STROKE_WIDTH
    }
}

/// The SVG of `name` in `library`, with its lines `width` wide where it is
/// drawn with lines.
fn markup_with_stroke(name: IconName, library: IconLibrary, width: f32) -> ImageSrc {
    let markup = name.markup_in(library);
    if width == DRAWN_STROKE_WIDTH {
        return ImageSrc::svg_markup(markup);
    }
    ImageSrc::svg_markup(
        &markup.replace("stroke-width=\"2\"", &format!("stroke-width=\"{width}\"")),
    )
}

/// The size icons take inside a control that does not give them one
/// (a button's, an input's): provided by the control.
#[derive(Debug, Clone, Copy)]
pub struct IconSizeContext(pub Memo<Size>);

/// Gives the icons inside the current component `size` when they have none
/// of their own (call it in the control's body, before its content).
pub fn provide_icon_size(size: impl Fn() -> Size + 'static) {
    provide_context(IconSizeContext(computed(size)));
    // The control's size wins over a part's side around it.
    provide_context(IconSideContext(None));
}

/// The size an icon without its own takes here: the control's, else `md`.
pub fn icon_size_here() -> Memo<Size> {
    match use_context::<IconSizeContext>() {
        Some(IconSizeContext(size)) => size,
        None => computed(|| Size::Md),
    }
}

/// Says the text here takes a color this library set (a button's, a
/// card's, a tooltip's): an icon or a spinner inside follows the text
/// around it. One outside every such part takes `foreground` instead, since NSH's own text
/// color, where nothing sets one, is black in both appearances.
#[derive(Debug, Clone, Copy)]
pub struct TextColorContext;

/// Says the text inside the current component takes a color this library
/// set (call it in the body of a component that colors its text).
pub fn provide_text_color() {
    provide_context(TextColorContext);
}

/// Whether a part of this library around here colors the text.
pub fn text_color_here() -> bool {
    use_context::<TextColorContext>().is_some()
}

/// A length icons take inside a part that sizes them apart from the
/// control sizes (an alert dialog's media: 32): provided by the part;
/// `None` inside a control within it.
#[derive(Debug, Clone, Copy)]
pub struct IconSideContext(pub Option<Memo<Points>>);

/// Gives the icons inside the current component `side` points when they
/// have no size of their own; the nearest of it and [`provide_icon_size`]
/// wins.
pub fn provide_icon_side(side: impl Fn() -> Points + 'static) {
    provide_context(IconSideContext(Some(computed(side))));
}

/// The props of [`Icon`].
#[derive(Debug, Clone, PartialEq, Props)]
pub struct IconProps {
    /// Which icon.
    pub name: Prop<IconName>,
    /// Its size: 12 / 14 / 16 / 16 points for `xs` / `sm` / `md` / `lg`
    /// (`icon-size-*`).
    /// Left out, the size of the control or part it is in (`md`
    /// elsewhere).
    pub size: Prop<Option<Size>>,
    /// Spin it (a spinner); it keeps spinning with reduced motion, as it
    /// says something is going on.
    #[prop(default)]
    pub spin: Prop<bool>,
}

/// An icon of the library, in the color of the text of the library's part
/// it is in (a button's, a badge's), `foreground` outside every such part;
/// `class` `text-…` goes over both.
#[component]
pub fn Icon(props: IconProps, _cx: Scope<NoEvent>) -> impl IntoElement {
    let t = theme();
    let here = icon_size_here();
    let part = use_context::<IconSideContext>().and_then(|IconSideContext(side)| side);
    let side = move || match (props.size.get(), part) {
        (Some(size), _) => t.length(icon_size_token(size)),
        (None, Some(side)) => side.get(),
        (None, None) => t.length(icon_size_token(here.get())),
    };
    let icon = icon_view(t, move || props.name.get(), side).style_when(
        move || props.spin.get() && !super::motion::loops_paused(),
        |s| s.animate_spin(),
    );
    // Inside a part that colors its text, it takes that color; elsewhere
    // the text color NSH passes is black whatever the appearance.
    if text_color_here() {
        icon
    } else {
        icon.text_color(move || t.color(FOREGROUND))
    }
}

/// The svg of icon `name`, `side` points square (for components drawing
/// their own icon parts).
pub(crate) fn icon_view(
    t: Theme,
    name: impl Fn() -> IconName + 'static,
    side: impl Fn() -> Points + Copy + 'static,
) -> Svg {
    svg(move || markup_with_stroke(name(), IconLibrary::of(t), icon_stroke_width(t)))
        .w(side)
        .h(side)
        .flex_shrink_0()
        .accessibility_elements_hidden(true)
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Each is colored as the text around it, and a line set's says its
    /// width once, as [`markup_with_stroke`] replaces it.
    #[test]
    fn every_icon_of_every_set_can_be_colored_and_a_line_one_weighted() {
        for name in ALL {
            for library in [
                IconLibrary::Lucide,
                IconLibrary::Tabler,
                IconLibrary::Phosphor,
                IconLibrary::Remix,
            ] {
                let svg = name.markup_in(library);
                assert!(svg.contains("currentColor"), "{name:?} {library:?}");
                let lines = matches!(library, IconLibrary::Lucide | IconLibrary::Tabler);
                assert_eq!(
                    svg.matches("stroke-width=\"2\"").count(),
                    usize::from(lines),
                    "{name:?} {library:?}"
                );
            }
        }
    }
}

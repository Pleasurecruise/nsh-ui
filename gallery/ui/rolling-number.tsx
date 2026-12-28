// An amount whose digits roll to their next value, each a strip of 0 to 9
// sliding behind its own place, as a counter's wheels turn. The hero's demo
// shows its amount in it (`hero-demo.tsx`, `hero-cards.tsx`).

import { reduceMotion, Text, View } from "nsh";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** How long a digit takes to its next place, in milliseconds. */
const ROLL = 420;

/**
 * `text` (a formatted number), its digits rolling. Their places are counted from the end, so a number that grows a
 * digit keeps the wheels it has. `lineHeight`: a wheel's height, in points.
 */
export function RollingNumber(props: { text: string; fontSize: number; lineHeight: number; class?: string }) {
  const places = () => Array.from({ length: props.text.length }, (_, i) => props.text.length - i);
  const at = (place: number) => props.text[props.text.length - place] ?? "";
  const type = () => ({ fontSize: props.fontSize, lineHeight: props.lineHeight });
  const text = `tabular-nums ${props.class ?? ""}`;
  return (
    <View class="flex-row" accessibilityLabel={props.text} role="text">
      <Each of={places()}>
        {(place) => (
          <If when={/\d/.test(at(place()))} else={<Text class={text} style={type()} accessibilityElementsHidden>{at(place())}</Text>}>
            <View class="overflow-hidden" style={{ height: props.lineHeight }} accessibilityElementsHidden>
              <View
                style={{
                  translate: [0, -(Number(at(place())) || 0) * props.lineHeight],
                  transitionProperty: "translate",
                  transitionDuration: reduceMotion() ? 0 : ROLL,
                  transitionTimingFunction: "ease-out",
                }}
              >
                {DIGITS.map((d) => (
                  <Text class={text} style={type()}>{d}</Text>
                ))}
              </View>
            </View>
          </If>
        )}
      </Each>
    </View>
  );
}

import { parse, SvgAst, type SvgProps } from 'react-native-svg';

type Read = ReturnType<typeof parse>;

/** Markup already read, by its text; the oldest go once there are more than KEEP. */
const READ = new Map<string, Read>();
const KEEP = 48;

function read(xml: string): Read {
  let ast = READ.get(xml);
  if (ast === undefined) {
    ast = parse(xml);
    READ.set(xml, ast);
    if (READ.size > KEEP) READ.delete(READ.keys().next().value as string);
  }
  return ast;
}

/**
 * An SVG drawn from its markup, like react-native-svg's SvgXml, but read once for good: SvgXml
 * reads the markup again (character by character, in JavaScript) each time it's drawn anew, so
 * every page that opened read its backdrop again, and the home's themes plate read a new one at
 * each turn of its faces. What's read is a drawing's description, the same wherever it's drawn.
 */
export function CachedSvgXml({ xml, ...props }: SvgProps & { xml: string }) {
  return <SvgAst ast={read(xml)} override={props} />;
}

import { RougeVarsType } from '../Subtheme';

// Based on Rouge's `github.light` theme (Primer color primitives). Generated with:
//   gem install rouge -v 5.1.0 && rougify style github.light
// then converted to the class list in `ROUGE_CLASS_NAMES`.
// Local adjustments to the upstream theme:
//  - `gr` (Generic::Error) is a visible red; upstream uses near-white text.
//  - Comment-colored text is `#6a727c` (upstream `#6e7781`) so that it also
//    passes AA (4.5:1) on the `#f6f8fa` background of non-enhanced code blocks.
//  - `gp`/`go` (console prompt/output) use the comment color so they stay
//    distinguishable; upstream leaves them unstyled.

const default_rouge_style: RougeVarsType = {
  cm: {
    // Comment::Multiline
    color: '#6a727c',
  },
  cp: {
    // Comment::Preproc
    color: '#6a727c',
  },
  c1: {
    // Comment::Single
    color: '#6a727c',
  },
  cs: {
    // Comment::Special
    color: '#6a727c',
  },
  cd: {
    // Comment
    color: '#6a727c',
  },
  c: {
    // Comment
    color: '#6a727c',
  },
  ch: {
    // Comment::Hashbang
    color: '#6a727c',
  },
  cpf: {
    // Comment::PreprocFile
    color: '#6a727c',
  },
  err: {
    // Error
    color: '#f6f8fa',
    'background-color': '#82071e',
  },
  gd: {
    // Generic::Deleted
    color: '#82071e',
    'background-color': '#ffebe9',
  },
  ge: {
    // Generic::Emph
    color: '#24292f',
    'font-style': 'italic',
  },
  gr: {
    // Generic::Error
    color: '#82071e',
  },
  gh: {
    // Generic::Heading
    color: '#0550ae',
    'font-weight': 'bold',
  },
  gi: {
    // Generic::Inserted
    color: '#116329',
    'background-color': '#dafbe1',
  },
  go: {
    // Generic::Output
    color: '#6a727c',
  },
  gp: {
    // Generic::Prompt
    color: '#6a727c',
  },
  gs: {
    // Generic::Strong
    color: '#24292f',
    'font-weight': 'bold',
  },
  gu: {
    // Generic::Subheading
    color: '#0550ae',
    'font-weight': 'bold',
  },
  gt: {
    // Generic::Traceback
    color: '#6a727c',
  },
  gl: {
    // Generic::Lineno
    color: '#6a727c',
  },
  kc: {
    // Keyword::Constant
    color: '#0550ae',
  },
  kd: {
    // Keyword::Declaration
    color: '#cf222e',
  },
  kn: {
    // Keyword::Namespace
    color: '#cf222e',
  },
  kp: {
    // Keyword::Pseudo
    color: '#cf222e',
  },
  kr: {
    // Keyword::Reserved
    color: '#cf222e',
  },
  kt: {
    // Keyword::Type
    color: '#cf222e',
  },
  kv: {
    // Keyword
    color: '#cf222e',
  },
  k: {
    // Keyword
    color: '#cf222e',
  },
  mf: {
    // Literal::Number::Float
    color: '#0550ae',
  },
  mh: {
    // Literal::Number::Hex
    color: '#0550ae',
  },
  il: {
    // Literal::Number::Integer::Long
    color: '#0550ae',
  },
  mi: {
    // Literal::Number::Integer
    color: '#0550ae',
  },
  mo: {
    // Literal::Number::Oct
    color: '#0550ae',
  },
  mb: {
    // Literal::Number
    color: '#0550ae',
  },
  mx: {
    // Literal::Number
    color: '#0550ae',
  },
  m: {
    // Literal::Number
    color: '#0550ae',
  },
  sb: {
    // Literal::String::Backtick
    color: '#0550ae',
  },
  sc: {
    // Literal::String::Char
    color: '#0a3069',
  },
  sd: {
    // Literal::String::Symbol
    color: '#0a3069',
  },
  s2: {
    // Literal::String::Double
    color: '#0a3069',
  },
  se: {
    // Literal::String::Escape
    color: '#0a3069',
  },
  sh: {
    // Literal::String::Heredoc
    color: '#0a3069',
  },
  si: {
    // Literal::String::Interpol
    color: '#24292f',
  },
  sx: {
    // Literal::String::Other
    color: '#0a3069',
  },
  sr: {
    // Literal::String::Regex
    color: '#116329',
  },
  s1: {
    // Literal::String::Single
    color: '#0a3069',
  },
  ss: {
    // Literal::String::Symbol
    color: '#0a3069',
  },
  s: {
    // Literal::String
    color: '#0a3069',
  },
  sa: {
    // Literal::String::Affix
    color: '#0a3069',
  },
  dl: {
    // Literal::String::Delimiter
    color: '#0a3069',
  },
  l: {
    // Literal
    color: '#0550ae',
  },
  ld: {
    // Literal::Date
    color: '#0550ae',
  },
  na: {
    // Name::Attribute
    color: '#116329',
  },
  bp: {
    // Name::Builtin::Pseudo
    color: '#0550ae',
  },
  nb: {
    // Name::Builtin
    color: '#953800',
  },
  nc: {
    // Name::Class
    color: '#953800',
  },
  no: {
    // Name::Constant
    color: '#953800',
  },
  nd: {
    // Name::Decorator
    color: '#8250df',
  },
  ni: {
    // Name::Entity
    color: '#24292f',
  },
  ne: {
    // Name::Exception
    color: '#0550ae',
  },
  nf: {
    // Name::Function
    color: '#8250df',
  },
  nl: {
    // Name::Label
    color: '#0550ae',
  },
  nn: {
    // Name::Namespace
    color: '#953800',
  },
  nt: {
    // Name::Tag
    color: '#116329',
  },
  nx: {}, // Name::Other: unstyled upstream (inherits text color)
  py: {
    // Name::Property
    color: '#0550ae',
  },
  fm: {
    // Name::Function::Magic
    color: '#8250df',
  },
  vm: {
    // Name::Variable::Magic
    color: '#0550ae',
  },
  vc: {
    // Name::Variable::Class
    color: '#0550ae',
  },
  vg: {
    // Name::Variable::Global
    color: '#0550ae',
  },
  vi: {
    // Name::Variable::Instance
    color: '#0550ae',
  },
  nv: {
    // Name::Variable
    color: '#0550ae',
  },
  ow: {
    // Operator::Word
    color: '#0550ae',
  },
  o: {
    // Operator
    color: '#0550ae',
  },
  w: {
    // Text::Whitespace
    color: '#24292f',
  },
  txt: {
    // Text
    color: '#24292f',
    'background-color': '#f6f8fa',
  },
};
export default default_rouge_style;

import { RougeVarsType } from '../Subtheme';

// Based on Rouge's `github.dark` theme (Primer color primitives). Generated with:
//   gem install rouge -v 5.1.0 && rougify style github.dark
// then converted to the class list in `ROUGE_CLASS_NAMES`.
// Local adjustments to the upstream theme:
//  - `gr` (Generic::Error) is a visible red; upstream uses near-white text.
//  - `gh`/`gu` (generic headings) use `#58a6ff`; upstream's `#1f6feb` is only
//    3.7:1 on the dark code background.
//  - `gp`/`go` (console prompt/output) use the comment color so they stay
//    distinguishable; upstream leaves them unstyled.

const github_dark_rouge_style: RougeVarsType = {
  cm: {
    // Comment::Multiline
    color: '#8b949e',
  },
  cp: {
    // Comment::Preproc
    color: '#8b949e',
  },
  c1: {
    // Comment::Single
    color: '#8b949e',
  },
  cs: {
    // Comment::Special
    color: '#8b949e',
  },
  cd: {
    // Comment
    color: '#8b949e',
  },
  c: {
    // Comment
    color: '#8b949e',
  },
  ch: {
    // Comment::Hashbang
    color: '#8b949e',
  },
  cpf: {
    // Comment::PreprocFile
    color: '#8b949e',
  },
  err: {
    // Error
    color: '#f0f6fc',
    'background-color': '#8e1519',
  },
  gd: {
    // Generic::Deleted
    color: '#ffdcd7',
    'background-color': '#67060c',
  },
  ge: {
    // Generic::Emph
    color: '#c9d1d9',
    'font-style': 'italic',
  },
  gr: {
    // Generic::Error
    color: '#ffa198',
  },
  gh: {
    // Generic::Heading
    color: '#58a6ff',
    'font-weight': 'bold',
  },
  gi: {
    // Generic::Inserted
    color: '#aff5b4',
    'background-color': '#033a16',
  },
  go: {
    // Generic::Output
    color: '#8b949e',
  },
  gp: {
    // Generic::Prompt
    color: '#8b949e',
  },
  gs: {
    // Generic::Strong
    color: '#c9d1d9',
    'font-weight': 'bold',
  },
  gu: {
    // Generic::Subheading
    color: '#58a6ff',
    'font-weight': 'bold',
  },
  gt: {
    // Generic::Traceback
    color: '#8b949e',
  },
  gl: {
    // Generic::Lineno
    color: '#8b949e',
  },
  kc: {
    // Keyword::Constant
    color: '#79c0ff',
  },
  kd: {
    // Keyword::Declaration
    color: '#ff7b72',
  },
  kn: {
    // Keyword::Namespace
    color: '#ff7b72',
  },
  kp: {
    // Keyword::Pseudo
    color: '#ff7b72',
  },
  kr: {
    // Keyword::Reserved
    color: '#ff7b72',
  },
  kt: {
    // Keyword::Type
    color: '#ff7b72',
  },
  kv: {
    // Keyword
    color: '#ff7b72',
  },
  k: {
    // Keyword
    color: '#ff7b72',
  },
  mf: {
    // Literal::Number::Float
    color: '#79c0ff',
  },
  mh: {
    // Literal::Number::Hex
    color: '#79c0ff',
  },
  il: {
    // Literal::Number::Integer::Long
    color: '#79c0ff',
  },
  mi: {
    // Literal::Number::Integer
    color: '#79c0ff',
  },
  mo: {
    // Literal::Number::Oct
    color: '#79c0ff',
  },
  mb: {
    // Literal::Number
    color: '#79c0ff',
  },
  mx: {
    // Literal::Number
    color: '#79c0ff',
  },
  m: {
    // Literal::Number
    color: '#79c0ff',
  },
  sb: {
    // Literal::String::Backtick
    color: '#79c0ff',
  },
  sc: {
    // Literal::String::Char
    color: '#a5d6ff',
  },
  sd: {
    // Literal::String::Symbol
    color: '#a5d6ff',
  },
  s2: {
    // Literal::String::Double
    color: '#a5d6ff',
  },
  se: {
    // Literal::String::Escape
    color: '#a5d6ff',
  },
  sh: {
    // Literal::String::Heredoc
    color: '#a5d6ff',
  },
  si: {
    // Literal::String::Interpol
    color: '#c9d1d9',
  },
  sx: {
    // Literal::String::Other
    color: '#a5d6ff',
  },
  sr: {
    // Literal::String::Regex
    color: '#7ee787',
  },
  s1: {
    // Literal::String::Single
    color: '#a5d6ff',
  },
  ss: {
    // Literal::String::Symbol
    color: '#a5d6ff',
  },
  s: {
    // Literal::String
    color: '#a5d6ff',
  },
  sa: {
    // Literal::String::Affix
    color: '#a5d6ff',
  },
  dl: {
    // Literal::String::Delimiter
    color: '#a5d6ff',
  },
  l: {
    // Literal
    color: '#79c0ff',
  },
  ld: {
    // Literal::Date
    color: '#79c0ff',
  },
  na: {
    // Name::Attribute
    color: '#7ee787',
  },
  bp: {
    // Name::Builtin::Pseudo
    color: '#79c0ff',
  },
  nb: {
    // Name::Builtin
    color: '#ffa657',
  },
  nc: {
    // Name::Class
    color: '#ffa657',
  },
  no: {
    // Name::Constant
    color: '#ffa657',
  },
  nd: {
    // Name::Decorator
    color: '#d2a8ff',
  },
  ni: {
    // Name::Entity
    color: '#c9d1d9',
  },
  ne: {
    // Name::Exception
    color: '#79c0ff',
  },
  nf: {
    // Name::Function
    color: '#d2a8ff',
  },
  nl: {
    // Name::Label
    color: '#79c0ff',
  },
  nn: {
    // Name::Namespace
    color: '#ffa657',
  },
  nt: {
    // Name::Tag
    color: '#7ee787',
  },
  nx: {}, // Name::Other: unstyled upstream (inherits text color)
  py: {
    // Name::Property
    color: '#79c0ff',
  },
  fm: {
    // Name::Function::Magic
    color: '#d2a8ff',
  },
  vm: {
    // Name::Variable::Magic
    color: '#79c0ff',
  },
  vc: {
    // Name::Variable::Class
    color: '#79c0ff',
  },
  vg: {
    // Name::Variable::Global
    color: '#79c0ff',
  },
  vi: {
    // Name::Variable::Instance
    color: '#79c0ff',
  },
  nv: {
    // Name::Variable
    color: '#79c0ff',
  },
  ow: {
    // Operator::Word
    color: '#79c0ff',
  },
  o: {
    // Operator
    color: '#79c0ff',
  },
  w: {
    // Text::Whitespace
    color: '#c9d1d9',
  },
  txt: {
    // Text
    color: '#c9d1d9',
    'background-color': '#161b22',
  },
};
export default github_dark_rouge_style;

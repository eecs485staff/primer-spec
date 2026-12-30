export default interface Subtheme {
  readonly name: string;
  readonly label: string;
  readonly theme_definition: SubthemeDefinitionType;
  apply(mode: SubthemeModeType): void;
  reset(mode: SubthemeModeType): void;
}

export const SUBTHEME_VARS = [
  '--sidebar-bg-color',
  '--sidebar-border-color',
  '--sidebar-heading-text-color',
  '--sidebar-heading-link-color',

  '--sidebar-toc-h1-link-color',
  '--sidebar-toc-h1-border-color',
  '--sidebar-toc-h2-link-color',

  '--sidebar-active-toc-section-bg-color',
  '--sidebar-active-toc-section-link-color',
  '--sidebar-active-toc-h1-section-link-color',
  '--sidebar-active-toc-h2-section-link-color',
  '--sidebar-toc-section-link-color',
  '--sidebar-tt-active-text-color',
  '--sidebar-tt-active-bg-color',
  '--sidebar-tt-active-border',
  '--sidebar-tt-active-border-radius',

  '--sidebar-resize-handle',
  '--sidebar-icon-color',

  '--main-heading-text-color',
  '--main-heading-link-color',
  '--main-link-color',
  '--hoverable-link-hover-color',
  '--main-header-border-bottom-color',
  '--main-image-border-color',
  '--main-image-border-color-inverted',

  '--tt-text-color',
  '--tt-bg-color',
  '--tt-border',
  '--tt-border-radius',
  '--main-bg-color',
  '--main-text-color',
  '--main-table-bg-color',
  '--main-table-bg-contrast-color',
  '--main-table-pre-bg-color',
  '--main-table-pre-text-color',
  '--main-table-pre-border',
  '--main-blockquote-text-color',
  '--main-blockquote-text-border',
  '--main-header-border-bottom-color',

  '--primer-spec-callout-neutral-bg-color',
  '--primer-spec-callout-neutral-text-color',
  '--primer-spec-callout-neutral-border-color',
  '--primer-spec-callout-info-bg-color',
  '--primer-spec-callout-info-text-color',
  '--primer-spec-callout-info-border-color',
  '--primer-spec-callout-info-icon-color',
  '--primer-spec-callout-warning-bg-color',
  '--primer-spec-callout-warning-text-color',
  '--primer-spec-callout-warning-border-color',
  '--primer-spec-callout-warning-icon-color',
  '--primer-spec-callout-danger-bg-color',
  '--primer-spec-callout-danger-text-color',
  '--primer-spec-callout-danger-border-color',
  '--primer-spec-callout-danger-icon-color',
  '--primer-spec-callout-success-bg-color',
  '--primer-spec-callout-success-text-color',
  '--primer-spec-callout-success-border-color',
  '--primer-spec-callout-success-icon-color',

  '--code-block-default-color',
  '--code-block-border-color',
  '--code-block-header-bg-color',
  '--code-block-bg-color',
  '--code-block-line-number-color',
  '--code-block-highlight-bg-color',
  '--code-block-highlight-shadow-color',
  '--code-block-button-color',
  '--code-block-button-bg-color',
  '--code-block-button-border-color',
  '--code-block-button-shadow',
  '--code-block-button-shadow-inset-color',
  '--code-block-button-hover-bg-color',
  '--code-block-button-hover-border-color',

  '--tooltip-background-color',
  '--tooltip-color',
  '--kbd-border-color',
] as const;

// As described in: https://stackoverflow.com/a/45257357/5868796
export type SubthemeDefinitionVariableType = (typeof SUBTHEME_VARS)[number];

// Mapped type: https://www.typescriptlang.org/docs/handbook/advanced-types.html#mapped-types
export type SubthemeModeDefinitionType = {
  [T in SubthemeDefinitionVariableType]?: string;
} & { rouge_theme: string };

export interface SubthemeDefinitionType {
  light: SubthemeModeDefinitionType;
  dark: SubthemeModeDefinitionType;
}

export interface RougeTheme {
  readonly name: string;
  apply(): void;
  reset(): void;
}

export const ROUGE_STYLE_PROPS = [
  'color',
  'background-color',
  'font-style',
  'font-weight',
] as const;

export const ROUGE_CLASS_NAMES = [
  'cm', // Comment::Multiline
  'cp', // Comment::Preproc
  'c1', // Comment::Single
  'cs', // Comment::Special
  'cd', // Comment
  'c', // Comment
  'ch', // Comment::Hashbang
  'cpf', // Comment::PreprocFile

  'err', // Error
  'gd', // Generic::Deleted
  'ge', // Generic::Emph
  'gr', // Generic::Error
  'gh', // Generic::Heading
  'gi', // Generic::Inserted
  'go', // Generic::Output
  'gp', // Generic::Prompt
  'gs', // Generic::Strong
  'gu', // Generic::Subheading
  'gt', // Generic::Traceback
  'gl', // Generic::Lineno

  'kc', // Keyword::Constant
  'kd', // Keyword::Declaration
  'kn', // Keyword::Namespace
  'kp', // Keyword::Pseudo
  'kr', // Keyword::Reserved
  'kt', // Keyword::Type
  'kv', // Keyword
  'k', // Keyword

  'mf', // Literal::Number::Float
  'mh', // Literal::Number::Hex
  'il', // Literal::Number::Integer::Long
  'mi', // Literal::Number::Integer
  'mo', // Literal::Number::Oct
  'mb', // Literal::Number
  'mx', // Literal::Number
  'm', // Literal::Number

  'sb', // Literal::String::Backtick
  'sc', // Literal::String::Char
  'sd', // Literal::String::Symbol
  's2', // Literal::String::Double
  'se', // Literal::String::Escape
  'sh', // Literal::String::Heredoc
  'si', // Literal::String::Interpol
  'sx', // Literal::String::Other
  'sr', // Literal::String::Regex
  's1', // Literal::String::Single
  'ss', // Literal::String::Symbol
  's', // Literal::String
  'sa', // Literal::String::Affix
  'dl', // Literal::String::Delimiter
  'l', // Literal
  'ld', // Literal::Date

  'na', // Name::Attribute
  'bp', // Name::Builtin::Pseudo
  'nb', // Name::Builtin
  'nc', // Name::Class
  'no', // Name::Constant
  'nd', // Name::Decorator
  'ni', // Name::Entity
  'ne', // Name::Exception
  'nf', // Name::Function
  'nl', // Name::Label
  'nn', // Name::Namespace
  'nt', // Name::Tag
  'nx', // Name::Other
  'py', // Name::Property
  'fm', // Name::Function::Magic
  'vm', // Name::Variable::Magic
  'vc', // Name::Variable::Class
  'vg', // Name::Variable::Global
  'vi', // Name::Variable::Instance
  'nv', // Name::Variable

  'ow', // Operator::Word
  'o', // Operator
  'w', // Text::Whitespace
  'txt', // Text
] as const;

export type RougeStyle = {
  [T in (typeof ROUGE_STYLE_PROPS)[number]]?: string;
};

export type RougeVarsType = {
  [T in (typeof ROUGE_CLASS_NAMES)[number]]: RougeStyle;
};

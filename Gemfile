# frozen_string_literal: true

source 'https://rubygems.org'

# NOTE: We don't use the `github-pages` meta-gem. Every release depends on
# commonmarker < 1.0, which requires Ruby < 4.0, so it can't be installed on
# Ruby 4. Instead we list Jekyll and the plugins that this repository's
# (development) site actually uses. The versions mirror GitHub Pages' where
# that matters. Sites that use the theme are built by GitHub Pages (or by their
# own workflow), not by this Gemfile.
gem 'jekyll', '~> 3.10'
gem 'jekyll-remote-theme', '0.4.3' # 0.5+ needs jekyll-github-metadata >= 2.15
gem 'jekyll-optional-front-matter'
gem 'jekyll-readme-index'
gem 'jekyll-relative-links'
gem 'jemoji'
gem 'kramdown-parser-gfm' # `kramdown.input: GFM` in _config.yml
gem 'jekyll-sass-converter', '1.5.2' # Ruby Sass, as on GitHub Pages
gem 'webrick'

# Jekyll 3.x on Ruby 3.2+ / 4.0 needs these.
# Context: https://github.com/seshrs/build-primer-spec-action#ruby-34-and-jekyll-3x
gem 'liquid', '>= 4.0.4' # 4.0.3 uses String#tainted?, removed in Ruby 3.2
gem 'csv' # no longer default gems as of Ruby 3.4
gem 'base64'
gem 'bigdecimal'
gem 'cgi' # CGI.parse (used by Rouge 3.x) was removed from Ruby 4's stdlib

# For runtime dependencies (Jekyll auto-includes those plugins for all users)
gemspec

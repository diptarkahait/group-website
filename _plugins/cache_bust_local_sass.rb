# Fix al_folio_core's bust_css_cache so it digests local `_sass/**/*` and
# `assets/css/main.scss` in addition to the theme gem's `_sass/**/*`.
# Without this, editing local Sass partials never changes `main.css?v=...`
# and browsers keep serving stale cached stylesheets.

module LocalSassCacheBust
  private

  def directory_files_content
    theme_content = super
    local_files = (Dir["_sass/**/*"] + Dir["assets/css/*.scss"])
      .reject { |f| File.directory?(f) }
      .sort
    local_content = local_files.map { |f| "#{f}:#{File.read(f)}" }.join("\n")
    "#{theme_content}\n#{local_content}"
  end
end

Jekyll::Hooks.register(:site, :after_init, priority: :low) do |_site|
  if defined?(Jekyll::CacheBust::CacheDigester) &&
     !Jekyll::CacheBust::CacheDigester.ancestors.include?(LocalSassCacheBust)
    Jekyll::CacheBust::CacheDigester.prepend(LocalSassCacheBust)
  end
end

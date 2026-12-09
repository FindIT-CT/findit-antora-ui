# findIT CT Antora UI

This theme is a light customization of the supplied Antora default UI source project. It preserves the original Gulp build, dependencies, layouts, navigation, page versions, and AsciiDoc styling.

## Preview and build

```sh
npm ci
npx gulp preview
```

Open http://localhost:5252.

```sh
npx gulp bundle
```

The compiled UI archive is generated at `build/ui-bundle.zip`. Reference that archive from your Antora playbook (adjust the path relative to your playbook):

```yaml
site:
  title: findIT CT Documentation
ui:
  bundle:
    url: ./path/to/build/ui-bundle.zip
    snapshot: true
```

Or supply the bundle with `antora --ui-bundle-url ./path/to/build/ui-bundle.zip antora-playbook.yml`.
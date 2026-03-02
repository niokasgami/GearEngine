/**
 * Fetch the current active plugins and parse its parameters.
 * @constructor
 */
export function FindPlugin<T>() : T {
  // @ts-ignore
  const currentScript = document.currentScript.src.match(/.+\/(.+)\.js/)[1];
  return Parse(PluginManager.parameters(currentScript));
}

function Parse(parameters: PluginParameters) : any {
  function parseParameters(object : string) {
    try {
      return JSON.parse(object, (key, value) => {
        try {
          return parseParameters(value)
        } catch (e) {
          return value
        }
      })
    } catch (e) {
      return object
    }
  }
  return parseParameters(JSON.stringify(parameters))
}

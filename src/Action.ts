
type callback = (...args: any[]) => void;

/**
 * The actionsList
 */
export const actions = new Map<string, callback>


/**
 * Allow you to register an action to the system
 * @param {string} actionName - the action name
 * @param {function} action - the action callback
 */
function registerAction(actionName: string, action: callback) {
  if (actions.has(actionName)) throw new Error("action is already registered");
  actions.set(actionName, action);
}


registerAction("full-heal", () => {
  const party = $gameParty.members();
  for (const actor of party) {
    actor.setHp(actor.mhp);
    actor.setMp(actor.mhp);
  }
});

/**
 * show an example of an action that use Arguments
 * and also heal for a percentage of your health
 */
registerAction("percent-heal", (args) => {
  const percent = args;
  console.log(percent);
  const party = $gameParty.members();
  for (const actor of party) {
    const value = Math.round(percent * actor.mhp / 100);
    actor.gainHp(value);
  }
});

/**
 * in this situation we show that we can add extra state
 * and chain an existing action
 * @deprecated
 */
registerAction("give-status", (args) => {
  const state = args;
  const party = $gameParty.members();
  for (const actor of party) {
    actor.addState(state);
  }
  /* @deprecated use action arrays instead.  */
  //inn.executeAction("full-heal", []);
});

/**
 * another example for a specific amount of health can be also negative
 */
registerAction("specific-heal", (args) => {
  const heal = args;
  const party = $gameParty.members();
  for (const actor of party) {
    actor.gainHp(heal);
  }
});

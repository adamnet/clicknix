// MAIN world, just before page-hook.js, which takes this and deletes it before
// page scripts run. Hook wrappers make the page's own calls through it: Chrome
// 157+ drops CSP/Trusted Types violations from extension script, and this
// sourceURL keeps page calls' violations reported. Keep sourceURL last.
{
  const apply = Reflect.apply;
  Object.defineProperty(window, "__clickNixPageCall", {
    configurable: true,
    value: (target, receiver, args) => apply(target, receiver, args),
  });
}
//# sourceURL=clicknix-page-call.js

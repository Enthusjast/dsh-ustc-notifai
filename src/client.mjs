import { NotifAiIcon } from './client/icons.jsx';
import { NotifAiView } from './client/NotifAiView.jsx';
import { ensureNotifAiStyles } from './client/styles.mjs';

const UI_REGISTRY_SYMBOL = Symbol.for('dsh-ustc-campus.ui.v1');

export const inject = [];

export function apply(ctx) {
  ctx.effect(() => {
    const removeStyles = ensureNotifAiStyles();
    let disposeTab = null;
    let timer = null;
    let attempts = 0;

    const tryMount = () => {
      const ui = globalThis[UI_REGISTRY_SYMBOL];
      if (!ui || typeof ui.registerTab !== 'function') return false;
      disposeTab = ui.registerTab({
        id: 'notifai',
        pluginId: 'dsh-ustc-notifai',
        label: 'NotifAI',
        subtitle: '全校公开通知 · 摘要与截止',
        icon: NotifAiIcon,
        order: 40,
        Component: NotifAiView
      });
      return true;
    };

    if (!tryMount()) {
      timer = setInterval(() => {
        attempts += 1;
        if (tryMount() || attempts >= 100) {
          clearInterval(timer);
          timer = null;
        }
      }, 100);
      timer.unref?.();
    }

    return () => {
      if (timer) clearInterval(timer);
      disposeTab?.();
      removeStyles();
    };
  });
}

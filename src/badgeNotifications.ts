/**
 * Tells the translator about the badges they just unlocked.
 *
 * A badge can be unlocked by a submitted letter, but also later, when a supervisor
 * approves a letter or when the backend evaluates the badges. So call notifyNewBadges
 * at any moment a new badge may be waiting: the backend returns each badge only once,
 * whatever the number of calls, tabs or devices.
 */

import { icon } from "@fortawesome/fontawesome-svg-core";
import { faTrophy } from "@fortawesome/free-solid-svg-icons";
import { NotyfEvent } from "notyf";
import { navigateTo } from "./components/Router/Router";
import _ from "./i18n";
import { models } from "./models";
import notyf from "./notifications";
import store from "./store";

/**
 * Above this number of badges, a single notification sums them up. It happens for
 * example when badges are awarded for letters translated in the past.
 */
const MAX_BADGE_TOASTS = 3;

// Notyf renders its messages as HTML, and badges are named by managers
function escapeHtml(text: string): string {
  const element = document.createElement('div');
  element.textContent = text;
  return element.innerHTML;
}

function showToast(message: string) {
  const toast = notyf.open({
    type: 'badge',
    message: escapeHtml(message),
    icon: icon(faTrophy).html.join(''), // same icon as the badges page in the menu
  });
  toast.on(NotyfEvent.Click, () => {
    notyf.dismiss(toast);
    navigateTo('/badges');
  });
}

export async function notifyNewBadges(): Promise<void> {
  // A notification shown in a hidden tab would be gone before the user comes back
  if (!store.userId || document.visibilityState !== 'visible') {
    return;
  }

  const badges = await models.translators.claimNewBadges();
  if (badges.length > MAX_BADGE_TOASTS) {
    showToast(_('{count} new badges unlocked').replace('{count}', `${badges.length}`));
    return;
  }
  for (const badge of badges) {
    showToast(_('New badge unlocked: {name}').replace('{name}', () => badge.name));
  }
}

/**
 * We define a single Notyf instance to use in the application,
 * so that configuration is shared.
 */

import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';

const notyf = new Notyf({
  // Customize notifications here
  
  // Show it 5 seconds 
  duration: 5000,

  types: [
    {
      type: 'badge',
      background: 'white',
      className: 'notyf-badge', // the other colors are in style.css
      duration: 8000,
      dismissible: true,
    },
  ],
});

export default notyf;
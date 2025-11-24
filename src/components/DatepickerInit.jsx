'use client';

import { useEffect } from 'react';

export default function DatepickerInit() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.$) {
      $('#datepicker').datepicker({
        iconsLibrary: 'fontawesome',
        icons: {
          rightIcon: '<span class="fa fa-caret-down"></span>',
        },
      });

      $('#datepicker2').datepicker({
        iconsLibrary: 'fontawesome',
        icons: {
          rightIcon: '<span class="fa fa-caret-down"></span>',
        },
      });
    }
  }, []);

  return null;
}

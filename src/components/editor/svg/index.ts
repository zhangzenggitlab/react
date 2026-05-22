import React from 'react'

function createSvgIcon(children: React.ReactNode) {
  return React.createElement(
    'svg',
    {
      viewBox: '0 0 24 24',
      width: 16,
      height: 16,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': true,
    },
    children
  )
}

export const editorToolbarIcons = {
  undo: createSvgIcon([
    React.createElement('path', { key: 'undo-arrow', d: 'M9 10H4V5' }),
    React.createElement('path', { key: 'undo-main', d: 'M4 10a8 8 0 1 1 2.3 5.7' }),
  ]),
  redo: createSvgIcon([
    React.createElement('path', { key: 'redo-arrow', d: 'M15 10h5V5' }),
    React.createElement('path', { key: 'redo-main', d: 'M20 10a8 8 0 1 0-2.3 5.7' }),
  ]),
  heading: createSvgIcon([
    React.createElement('path', { key: 'h-left', d: 'M6 4v16' }),
    React.createElement('path', { key: 'h-right', d: 'M14 4v16' }),
    React.createElement('path', { key: 'h-mid', d: 'M6 12h8' }),
  ]),
  bold: createSvgIcon([
    React.createElement('path', { key: 'b-main', d: 'M7 5h6a4 4 0 0 1 0 8H7z' }),
    React.createElement('path', { key: 'b-sub', d: 'M7 13h7a3.5 3.5 0 0 1 0 7H7z' }),
  ]),
  italic: createSvgIcon([
    React.createElement('path', { key: 'i-top', d: 'M10 4h10' }),
    React.createElement('path', { key: 'i-main', d: 'M14 4l-4 16' }),
    React.createElement('path', { key: 'i-bottom', d: 'M4 20h10' }),
  ]),
  underline: createSvgIcon([
    React.createElement('path', { key: 'u-main', d: 'M8 4v7a4 4 0 0 0 8 0V4' }),
    React.createElement('path', { key: 'u-line', d: 'M5 20h14' }),
  ]),
  highlight: createSvgIcon([
    React.createElement('path', { key: 'hl-pen', d: 'M5 16l8-8 3 3-8 8H5z' }),
    React.createElement('path', { key: 'hl-line', d: 'M3 21h18' }),
  ]),
  link: createSvgIcon([
    React.createElement('path', { key: 'link-left', d: 'M10 13a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1 1' }),
    React.createElement('path', { key: 'link-right', d: 'M14 11a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1-1' }),
  ]),
  strike: createSvgIcon([
    React.createElement('path', { key: 's-top', d: 'M6 7.5c1.2-2 3.2-3 6-3 3.7 0 6 1.8 6 4.5' }),
    React.createElement('path', { key: 's-mid', d: 'M4 12h16' }),
    React.createElement('path', { key: 's-bottom', d: 'M18 16.5c-1.2 2-3.2 3-6 3-3.7 0-6-1.8-6-4.5' }),
  ]),
  blockquote: createSvgIcon([
    React.createElement('path', { key: 'q-left-top', d: 'M6 8h4v4H7v4H5v-5a3 3 0 0 1 1-3z' }),
    React.createElement('path', { key: 'q-right-top', d: 'M14 8h4v4h-3v4h-2v-5a3 3 0 0 1 1-3z' }),
  ]),
  codeBlock: createSvgIcon([
    React.createElement('path', { key: 'c-left', d: 'M9 18l-6-6 6-6' }),
    React.createElement('path', { key: 'c-right', d: 'M15 6l6 6-6 6' }),
  ]),
  bulletList: createSvgIcon([
    React.createElement('circle', { key: 'ul-dot1', cx: 5, cy: 7, r: 1.5 }),
    React.createElement('circle', { key: 'ul-dot2', cx: 5, cy: 12, r: 1.5 }),
    React.createElement('circle', { key: 'ul-dot3', cx: 5, cy: 17, r: 1.5 }),
    React.createElement('path', { key: 'ul-line1', d: 'M9 7h10' }),
    React.createElement('path', { key: 'ul-line2', d: 'M9 12h10' }),
    React.createElement('path', { key: 'ul-line3', d: 'M9 17h10' }),
  ]),
  orderedList: createSvgIcon([
    React.createElement('path', { key: 'ol-one-a', d: 'M4.5 7h1.5V5.5' }),
    React.createElement('path', { key: 'ol-one-b', d: 'M6 9V5.5' }),
    React.createElement('path', { key: 'ol-two-a', d: 'M4.5 15.5c0-1 2-1 2-2.5a1 1 0 0 0-2 0' }),
    React.createElement('path', { key: 'ol-two-b', d: 'M4.5 15.5h2' }),
    React.createElement('path', { key: 'ol-line1', d: 'M10 7h10' }),
    React.createElement('path', { key: 'ol-line2', d: 'M10 14h10' }),
  ]),
  horizontalRule: createSvgIcon([
    React.createElement('path', { key: 'hr-main', d: 'M4 12h16' }),
    React.createElement('path', { key: 'hr-left', d: 'M4 9v6' }),
    React.createElement('path', { key: 'hr-right', d: 'M20 9v6' }),
  ]),
  alignLeft: createSvgIcon([
    React.createElement('path', { key: 'al-1', d: 'M4 6h16' }),
    React.createElement('path', { key: 'al-2', d: 'M4 10h10' }),
    React.createElement('path', { key: 'al-3', d: 'M4 14h16' }),
    React.createElement('path', { key: 'al-4', d: 'M4 18h10' }),
  ]),
  alignCenter: createSvgIcon([
    React.createElement('path', { key: 'ac-1', d: 'M4 6h16' }),
    React.createElement('path', { key: 'ac-2', d: 'M7 10h10' }),
    React.createElement('path', { key: 'ac-3', d: 'M4 14h16' }),
    React.createElement('path', { key: 'ac-4', d: 'M7 18h10' }),
  ]),
  alignRight: createSvgIcon([
    React.createElement('path', { key: 'ar-1', d: 'M4 6h16' }),
    React.createElement('path', { key: 'ar-2', d: 'M10 10h10' }),
    React.createElement('path', { key: 'ar-3', d: 'M4 14h16' }),
    React.createElement('path', { key: 'ar-4', d: 'M10 18h10' }),
  ]),
  // Keep one extra icon style sample for later extension.
  paragraph: createSvgIcon(
    React.createElement('path', { d: 'M7 5h8a4 4 0 1 1 0 8h-4v6M11 5v14' })
  ),
}

# Retzef bot website

A local recreation of the public Retzef bot site and its dashboard layout.

## Run

Use Node.js 18 or newer.

~~~sh
node server.js
~~~

Open http://127.0.0.1:3000. Run the automated checks with \`node --test\`.

The public pages include features, commands, leaderboards, discovery, docs, status, contact, ideas, music and account views. The dashboard preview is available from the sign-in page. Its sample server settings, ideas and messages are stored in \`data/preview.json\` on this machine.

## Existing services

This workspace contained no application source or Git repository. The sign-in button links to the existing Retzef sign-in service by default. Set \`RETZEF_LOGIN_URL\` to an existing sign-in entry point if one is available. The local preview has no Discord session, live bot connection, message delivery or production API integration. Its settings do not change Discord servers. Some dashboard forms and secondary pages are approximations based on the visible original interface.

The original theme and visible icons and avatar were collected from the supplied site. Poppins and Rajdhani are included with their Open Font License files in \`public/fonts\`.

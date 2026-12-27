export const invite = 'https://discord.com/oauth2/authorize?client_id=1586767919935656091&scope=bot%20applications.commands&permissions=9896950361174';
export const description = 'Retzef bot brings welcome cards, moderation, levels, giveaways and games to your server, all in one bot.';
export const features = [
  {name:'Welcomer', slug:'welcomer', category:'Community', icon:'door-open', desc:'Welcome cards and messages that greet every new member by name.', title:'A welcome for every new member', ticks:['Image cards in your colours','A welcome message in your words','A role the moment they join'], channel:'welcome', message:'Hey @New member, welcome to your server! You are our newest member.', detail:'New members get a welcome card with their name and avatar, a message in your words and a role the moment they join. Send a private hello too, with your rules and where to start.', steps:[['Add the bot','Press Add to Discord on this site and pick your server.'],['Pick a channel','Choose where welcome messages go.'],['Write your message','Use your own words and turn on the image card.']]},
  {name:'Moderation', slug:'moderation', category:'Moderation', icon:'gavel', desc:'Ban, kick, warn and timeout, with every action saved to a mod log.', title:'Warnings, timeouts and a mod log', ticks:['Warnings that add up to a timeout','A log channel for every action','Commands only your staff can use'], channel:'mod-log', embed:['Member timed out','Reason: Spamming invite links','The moderator and the time are saved in the mod log.'], detail:'Fast commands for your staff, each with a reason that goes in the mod log. Warnings add up on their own, so repeat trouble gets a timeout with nobody stepping in.'},
  {name:'Leveling', slug:'leveling', category:'Community', icon:'chart-line', desc:'XP for chatting, rank cards and roles that unlock as members level up.', title:'Levels and roles for active members', ticks:['Rank cards with progress','Roles that unlock by level','A leaderboard for your server'], channel:'general', message:'GG! You just reached a new level and unlocked the Regular role.', detail:'Members earn XP for taking part, see their progress on a rank card and unlock roles as they level up. The leaderboard shows who is most active.'},
  {name:'Auto mod', slug:'auto-mod', category:'Moderation', icon:'shield-halved', desc:'Stops spam, scam links and invite floods before anyone sees them.'},
  {name:'Economy', slug:'economy', category:'Community', icon:'coins', desc:'Work, daily rewards and a server shop. Every server has its own money.'},
  {name:'Minigames', slug:'minigames', category:'Fun', icon:'gamepad', desc:'Tic tac toe, trivia and more, played right in the chat.'},
  {name:'Giveaways', slug:'giveaways', category:'Fun', icon:'gift', desc:'Giveaways with requirements, rerolls and a live entry count.'},
  {name:'Reaction roles', slug:'reaction-roles', category:'Community', icon:'tags', desc:'Buttons and menus that hand out roles on their own.'},
  {name:'Polls', slug:'polls', category:'Community', icon:'message', desc:'Ask a question, get answers as buttons and see the results live.'},
  {name:'Stream alerts', slug:'stream-alerts', category:'Alerts', icon:'tower-broadcast', desc:'Posts when you go live on Twitch or upload on YouTube.'}
];
export const commands = [
  {name:'send', desc:'Direct Message a user or send a message (administrator)'},
  {name:'send-dashboard', desc:'Dashboard for Direct message and send'}
];
export const faq = [
  ['Is Retzef bot free?','Yes. Add Retzef bot to your server and every feature on this page is ready to use.'],
  ['What permissions does it need?','Only what its features use: sending messages, managing roles for role rewards and moderating members for moderation.'],
  ['Can my moderators set it up?', "Anyone with Manage Server can change Retzef bot’s settings for your server."],
  ['Does every server have its own settings?','Yes. Levels, coins and settings belong to each server, so nothing carries over from somewhere else.'],
  ['Where do I get help?','Join the support server and ask the team there. You can also contact the team from this site.']
];
export const docSections = [
  ['Add Retzef bot to your server','add-retzef-bot-to-your-server'],
  ['Set up the welcome message','set-up-the-welcome-message'],
  ['Find a command','find-a-command'],
  ['Get help','get-help']
];
export const categories = ['All','Gaming','Community','Anime','Music','Art','Study','Tech','Roleplay','Esports','Memes','Support','Other'];
export const modules = [
  ['Welcomer','welcomer','door-open','#22a559','Welcomes, goodbyes and boost thank yous for this server, and what happens to bots, raids and risky accounts.',1,'Pick welcome channel',['Joins','Leaves','Boosts']],
  ['Tickets','tickets','ticket','#f97316','How members open tickets in this server, what staff can do, the timers and how tickets close.',3,'Pick transcript channel',['Panel','Opening','Staff tools','Automations','Closing']],
  ['Open tickets','open-tickets','ticket','#f97316','Tickets currently open in this server.'],
  ['Ticket inbox','modmail-inbox','inbox','#f97316','Messages sent to the bot for your staff.'],
  ['Blocked members','blocked-members','user-slash','#80848e','Members blocked from opening tickets.'],
  ['Member notes','member-notes','note-sticky','#80848e','Notes for your server’s members.'],
  ['Counting','counting','hashtag','#eab308',"This server’s counting game: its channels, rules, mistakes, saves, milestones and what the bot says.",1,'Pick counting channels',['Channels','Rules','Messages']],
  ['Reaction Roles','reactionroles','tags','#ec4899',"This server’s role menu: its roles, how members pick, who can use it and the replies.",1,'',['Roles','Look and post','Who can use it','Messages']],
  ['Giveaways','giveaways','gift','#8b5cf6','Giveaways in this server: where they go, who can host and enter, the draw, prize codes and the replies.',1,'Pick giveaway channel',['Post','Entering','Winners','Prizes','Command replies']],
  ['Starboard','starboard','star','#eab308',"This server’s starboard: where starred messages go, what counts, the card, rewards and the replies.",1,'',['Post','Rules','Messages']],
  ['Birthdays','birthdays','cake-candles','#f97316',"Members’ birthdays in this server: the post, the birthday role, wishes, the upcoming list, anniversaries, and the messages.",1,'Pick birthday channel',['Posts','Roles','Messages']],
  ['Honeypot','honeypot','user-shield','#a855f7','A trap channel for spam bots and hacked accounts in this server.',2,'Pick trap channels',['Channels','Messages']],
  ['Verification','verification','user-check','#14b8a6','How new members get into this server: the verify panel, the roles, account checks, wrong tries, raids, and the messages.',0,'',['Panel','Roles','Messages']],
  ['Leveling','leveling','chart-bar','#3b82f6','XP for chatting and voice in this server: role rewards, multipliers, level-up messages, leaderboards, prestige, rank card colours, and every message.',0,'',['Messages','Voice','More ways to earn','Where XP is off','How fast levels come','Rewards','Rank card']],
  ['Invite Tracker','invites','turn-up','#06b6d4','Who invited whom in this server: what counts as fake, leaves and rejoins, the invite log, boards and seasons, personal links, and the messages.',1,'Pick links open in',['Tracking','Boards','Messages']],
  ['Global Chat','globalchat','globe','#14b8a6','Link a channel in your server to a shared chat with other servers.',0,'',['Channel','Messages']],
  ['Modmail','modmail','envelope','#f97316','Members DM the bot to reach your staff: where threads open, who answers, what goes to the member, closing and the messages.',1,'Pick transcript channel or forum',['Opening','Closing','Messages']],
  ['Auto-React','autoreact','face-smile-beam','#ec4899','Reactions the bot adds to messages in this server: rules for channels, members and words, the options, and every reply.',0,'',['Rules','Messages']],
  ['Media Channels','media','images','#3b82f6','Channels for pictures, videos, links or files only in this server: what each channel allows, warnings, and the messages.',0,'',['Channels','Messages']],
  ['Sticky Messages','sticky','note-sticky','#eab308','Keep a message at the bottom of a channel. It moves back down when the chat pauses.',0,'',['Messages','Channels']],
  ['Autoresponder','autoresponder','message','#14b8a6','Answers the bot sends when a message matches, tags members send with /tag, the FAQ panel and every message.',0,'',['Replies','Messages']],
  ['Polls','polls','square-poll-vertical','#8b5cf6',"Polls in this server: who starts them, their types, how people vote, how results look, members’ Discord polls, and every message.",0,'',['Polls','Results','Messages']],
  ['Poll list','poll-list','square-poll-vertical','#8b5cf6','Polls in this server.'],
  ['Scheduled Messages','scheduled','calendar-days','#3b82f6','Posts that go out on a schedule in this server, each with its own channel, times and versions.',0,'',['Posts','Messages']],
  ['Auto Roles','autoroles','tags','#ec4899','Roles when members join, their roles back when they return, and the messages.',0,'',['Roles','Messages']],
  ['Temp Voice Channels','tempvoice','headset','#06b6d4','Members join a hub and get their own voice channel with a control panel.',0,'',['Hubs','Controls','Messages']],
  ['Statistic Channels','stats','chart-bar','#3b82f6','Locked voice channels whose names show this server’s numbers.',0,'',['Channels','Goals']],
  ['Weather','weather','cloud-sun','#06b6d4','The weather command, a daily weather post, severe weather alerts for your area, and the messages.',0,'',['Weather','Messages']],
  ['Emoji Manager','emoji','face-smile','#ec4899','Emoji settings, usage stats, the change log, and the messages.',0,'',['Emoji','Messages']],
  ['Question of the Day','qotd','lightbulb','#eab308','A daily question in this server: when it goes out, the question bank, members’ questions and their review, answers and streaks.',1,'Pick question channel',['Questions','Schedule','Messages']],
  ['Questions to review','qotd-review','clipboard-list','#eab308','Questions submitted by members.'],
  ['Suggestions','suggestions','thumbs-up','#22a559','Suggestions in this server: boards, voting, statuses and reasons, updates, rules, the roadmap and lists, and every message.',1,'Pick channel',['Board','Voting','Messages']],
  ['Twitch Alerts','twitchalerts','video','#9146ff','Post when the streamers this server follows go live on Twitch.',1,'Pick default channel',['Alerts','Messages']],
  ['YouTube Alerts','youtubealerts','video','#ef4444','Post when the YouTube channels this server follows upload a video or a Short.',1,'Pick default channel',['Alerts','Messages']],
  ['Kick Alerts','kickalerts','video','#22a559','Post when the streamers this server follows go live on Kick.',1,'Pick default channel',['Alerts','Messages']],
  ['Moderation','moderation','hammer','#ef4444','Moderation in this server: staff levels, points and the ladder, AutoMod, appeals, reports, the mod log, and every message.',2,'Pick channel for appeals',['Overview','Actions','Messages']],
  ['Cases','mod-cases','clipboard-list','#ef4444','Moderation cases for this server.'],
  ['Music','music','music','#8b5cf6',"Music in this server’s voice channels: the player, queue limits, DJs and vote to skip, leaving and 24/7, volume and filters, playlists, and the messages.",1,'Pick post it in',['Player','Queue','Messages']]
].map(([name,slug,icon,color,desc,needed=0,missing='',tabs=[]])=>({name,slug,icon,color,desc,needed,missing,tabs}));
export const serverPages = [
  {name:'Commands',slug:'commands',icon:'terminal'},
  {name:'Change log',slug:'changes',icon:'clock-rotate-left'},
  {name:'Ban appeals',slug:'appeals',icon:'gavel'},
  {name:'Members and roles',slug:'roles',icon:'users'},
  {name:'Dashboard access',slug:'access',icon:'user-shield'},
  {name:'Bot updates',slug:'updates',icon:'newspaper'},
  {name:'On the website',slug:'website',icon:'compass'},
  {name:'Music player',slug:'music-player',icon:'music'},
  {name:'Send feedback',slug:'contact',icon:'envelope'}
];

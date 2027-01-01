const VOICES = ["en-AU-NatashaNeural", "en-AU-WilliamNeural", "en-CA-ClaraNeural", "en-CA-LiamNeural", "en-HK-SamNeural", "en-HK-YanNeural", "en-IN-NeerjaExpressiveNeural", "en-IN-NeerjaNeural", "en-IN-PrabhatNeural", "en-IE-ConnorNeural", "en-IE-EmilyNeural", "en-KE-AsiliaNeural", "en-KE-ChilembaNeural", "en-NZ-MitchellNeural", "en-NZ-MollyNeural", "en-NG-AbeoNeural", "en-NG-EzinneNeural", "en-PH-JamesNeural", "en-PH-RosaNeural", "en-SG-LunaNeural", "en-SG-WayneNeural", "en-ZA-LeahNeural", "en-ZA-LukeNeural", "en-TZ-ElimuNeural", "en-TZ-ImaniNeural", "en-GB-LibbyNeural", "en-GB-MaisieNeural", "en-GB-RyanNeural", "en-GB-SoniaNeural", "en-GB-ThomasNeural", "en-US-AvaMultilingualNeural", "en-US-AndrewMultilingualNeural", "en-US-EmmaMultilingualNeural", "en-US-BrianMultilingualNeural", "en-US-AvaNeural", "en-US-AndrewNeural", "en-US-EmmaNeural", "en-US-BrianNeural", "en-US-AnaNeural", "en-US-AriaNeural", "en-US-ChristopherNeural", "en-US-EricNeural", "en-US-GuyNeural", "en-US-JennyNeural", "en-US-MichelleNeural", "en-US-RogerNeural", "en-US-SteffanNeural"];
const THEME_OPTIONS = ["Automatic", "Generic", "Back to the Future", "Star Wars", "Star Trek", "Ghostbusters", "Die Hard", "Grinch", "The Office", "Harry Potter", "Cyberpunk", "LCARS (starship console)", "Pip-Boy (green)", "Pip-Boy (amber)", "Matrix (digital rain)", "Tron (the grid)", "Nostromo (MU/TH/UR terminal)", "Synthwave (neon sunset)", "HAL 9000 (calm and red)", "Back to the Future (Time Circuits)", "New Year", "Christmas", "Thanksgiving", "Halloween", "Labor Day", "Independence Day", "Juneteenth", "Father's Day", "Pride", "Memorial Day", "Mother's Day", "St. Patrick's Day", "Easter", "Valentine's Day", "Spring", "Summer", "Autumn", "Winter"];
const LABEL_TO_ID = {"Generic": "generic", "Back to the Future": "back_to_the_future", "Star Wars": "star_wars", "Star Trek": "star_trek", "Ghostbusters": "ghostbusters", "Die Hard": "die_hard", "Grinch": "grinch", "The Office": "the_office", "Harry Potter": "harry_potter", "New Year": "new_year", "Christmas": "christmas", "Thanksgiving": "thanksgiving", "Halloween": "halloween", "Labor Day": "labor_day", "Independence Day": "independence_day", "Juneteenth": "juneteenth", "Father's Day": "fathers_day", "Pride": "pride", "Memorial Day": "memorial_day", "Mother's Day": "mothers_day", "St. Patrick's Day": "st_patricks", "Easter": "easter", "Valentine's Day": "valentines", "Spring": "spring", "Summer": "summer", "Autumn": "autumn", "Winter": "winter", "Cyberpunk": "cyberpunk", "LCARS (starship console)": "lcars", "Pip-Boy (green)": "pipboy_green", "Pip-Boy (amber)": "pipboy_amber", "Matrix (digital rain)": "matrix", "Tron (the grid)": "tron", "Nostromo (MU/TH/UR terminal)": "nostromo", "Synthwave (neon sunset)": "synthwave", "HAL 9000 (calm and red)": "hal_9000", "Back to the Future (Time Circuits)": "bttf_time_circuits"};
const PHRASES = {"generic": ["Person detected on {camera}.", "Movement detected on {camera}.", "Someone spotted on {camera}.", "Alert: activity on {camera}.", "Detection on {camera}."], "back_to_the_future": ["Great Scott!, Someone is detected on {camera}!", "Back to the future! Someone is detected on {camera}!", "We don't need roads! Someone is detected on {camera}!", "1.21 gigawatts! Someone is detected on {camera}!", "Doc Brown! Someone is detected on {camera}!", "Marty McFly! Someone is detected on {camera}!", "This is perfect! Someone is detected on {camera}!", "Einstein my dog! Someone is detected on {camera}!", "88 miles per hour! Someone is detected on {camera}!", "Time machine! Someone is detected on {camera}!", "Flux capacitor! Someone is detected on {camera}!", "Great Scott! Someone detected on {camera}!", "Hold on to your butts! Someone detected on {camera}!", "Back to the future! Someone detected on {camera}!", "We don't need roads! Someone detected on {camera}!", "1.21 gigawatts! Someone detected on {camera}!", "Doc Brown! Someone detected on {camera}!", "Marty McFly! Someone detected on {camera}!", "This is perfect! Someone detected on {camera}!", "Einstein my dog! Someone detected on {camera}!", "88 miles per hour! Someone detected on {camera}!", "Time machine! Someone detected on {camera}!", "Flux capacitor! Someone detected on {camera}!", "Great Scott! Movement on {camera}!", "Hold on to your butts! Movement on {camera}!", "Back to the future! Movement on {camera}!", "We don't need roads! Movement on {camera}!", "1.21 gigawatts! Movement on {camera}!", "Doc Brown! Movement on {camera}!", "Marty McFly! Movement on {camera}!", "This is perfect! Movement on {camera}!", "Einstein my dog! Movement on {camera}!", "88 miles per hour! Movement on {camera}!", "Time machine! Movement on {camera}!", "Flux capacitor! Movement on {camera}!", "Great Scott! Person spotted on {camera}!", "Hold on to your butts! Person spotted on {camera}!", "Back to the future! Person spotted on {camera}!", "We don't need roads! Person spotted on {camera}!", "1.21 gigawatts! Person spotted on {camera}!", "Doc Brown! Person spotted on {camera}!", "Marty McFly! Person spotted on {camera}!", "This is perfect! Person spotted on {camera}!", "Einstein my dog! Person spotted on {camera}!", "88 miles per hour! Person spotted on {camera}!", "Time machine! Person spotted on {camera}!", "Flux capacitor! Person spotted on {camera}!", "Great Scott! Alert for {camera}!", "Hold on to your butts! Alert for {camera}!", "Back to the future! Alert for {camera}!"], "star_wars": ["I am your father! Someone detected on {camera}!", "Do or do not! Someone detected on {camera}!", "The force is strong! Someone detected on {camera}!", "Lump in your throat! Someone detected on {camera}!", "Bad feeling about this! Someone detected on {camera}!", "Obi-Wan Kenobi! Someone detected on {camera}!", "Luke Skywalker! Someone detected on {camera}!", "Darth Vader! Someone detected on {camera}!", "Empire strikes back! Someone detected on {camera}!", "Millennium Falcon! Someone detected on {camera}!", "Help me Obi-Wan! Someone detected on {camera}!", "May the force be with you! Movement on {camera}!", "I am your father! Movement on {camera}!", "Do or do not! Movement on {camera}!", "The force is strong! Movement on {camera}!", "Lump in your throat! Movement on {camera}!", "Bad feeling about this! Movement on {camera}!", "Obi-Wan Kenobi! Movement on {camera}!", "Luke Skywalker! Movement on {camera}!", "Darth Vader! Movement on {camera}!", "Empire strikes back! Movement on {camera}!", "Millennium Falcon! Movement on {camera}!", "Help me Obi-Wan! Movement on {camera}!", "I am your father! Person spotted on {camera}!", "Do or do not! Person spotted on {camera}!", "The force is strong! Person spotted on {camera}!", "Lump in your throat! Person spotted on {camera}!", "Bad feeling about this! Person spotted on {camera}!", "Obi-Wan Kenobi! Person spotted on {camera}!", "Luke Skywalker! Person spotted on {camera}!", "Darth Vader! Person spotted on {camera}!", "Empire strikes back! Person spotted on {camera}!", "Millennium Falcon! Person spotted on {camera}!", "Help me Obi-Wan! Person spotted on {camera}!", "May the force be with you! Alert for {camera}!", "I am your father! Alert for {camera}!", "Do or do not! Alert for {camera}!", "The force is strong! Alert for {camera}!", "Lump in your throat! Alert for {camera}!", "Bad feeling about this! Alert for {camera}!", "Obi-Wan Kenobi! Alert for {camera}!", "Luke Skywalker! Alert for {camera}!", "Darth Vader! Alert for {camera}!", "Empire strikes back! Alert for {camera}!", "Millennium Falcon! Alert for {camera}!", "Help me Obi-Wan! Alert for {camera}!", "May the force be with you! Detection at {camera}!", "I am your father! Detection at {camera}!", "Do or do not! Detection at {camera}!", "The force is strong! Detection at {camera}!"], "star_trek": ["Live long and prosper! Someone detected on {camera}!", "Beam me up Scotty! Someone detected on {camera}!", "Highly illogical! Someone detected on {camera}!", "The needs of the many! Someone detected on {camera}!", "Make it so! Someone detected on {camera}!", "Tea Earl Grey Hot! Someone detected on {camera}!", "Space the final frontier! Someone detected on {camera}!", "Resistance is futile! Someone detected on {camera}!", "You will be assimilated! Someone detected on {camera}!", "Captain Kirk! Someone detected on {camera}!", "Mr. Spock! Someone detected on {camera}!", "Good day to die! Someone detected on {camera}!", "Live long and prosper! Movement on {camera}!", "Beam me up Scotty! Movement on {camera}!", "Highly illogical! Movement on {camera}!", "The needs of the many! Movement on {camera}!", "Make it so! Movement on {camera}!", "Tea Earl Grey Hot! Movement on {camera}!", "Space the final frontier! Movement on {camera}!", "Resistance is futile! Movement on {camera}!", "You will be assimilated! Movement on {camera}!", "Captain Kirk! Movement on {camera}!", "Mr. Spock! Movement on {camera}!", "Good day to die! Movement on {camera}!", "Live long and prosper! Person spotted on {camera}!", "Beam me up Scotty! Person spotted on {camera}!", "Highly illogical! Person spotted on {camera}!", "The needs of the many! Person spotted on {camera}!", "Make it so! Person spotted on {camera}!", "Tea Earl Grey Hot! Person spotted on {camera}!", "Space the final frontier! Person spotted on {camera}!", "Resistance is futile! Person spotted on {camera}!", "You will be assimilated! Person spotted on {camera}!", "Captain Kirk! Person spotted on {camera}!", "Mr. Spock! Person spotted on {camera}!", "Good day to die! Person spotted on {camera}!", "Live long and prosper! Alert for {camera}!", "Beam me up Scotty! Alert for {camera}!", "Highly illogical! Alert for {camera}!", "The needs of the many! Alert for {camera}!", "Make it so! Alert for {camera}!", "Tea Earl Grey Hot! Alert for {camera}!", "Space the final frontier! Alert for {camera}!", "Resistance is futile! Alert for {camera}!", "You will be assimilated! Alert for {camera}!", "Captain Kirk! Alert for {camera}!", "Mr. Spock! Alert for {camera}!", "Good day to die! Alert for {camera}!", "Live long and prosper! Detection at {camera}!", "Beam me up Scotty! Detection at {camera}!"], "ghostbusters": ["We're coming! Someone detected on {camera}!", "I aim to misbehave! Someone detected on {camera}!", "Who ya gonna call! Someone detected on {camera}!", "Ghostbusters! Someone detected on {camera}!", "Slimer! Someone detected on {camera}!", "Zuul! Someone detected on {camera}!", "Vinz Clortho! Someone detected on {camera}!", "An unreasonable enforcement! Someone detected on {camera}!", "Eating a sandwich! Someone detected on {camera}!", "Cross the streams! Someone detected on {camera}!", "The afterlife! Someone detected on {camera}!", "Ectoplasm! Someone detected on {camera}!", "We're coming! Movement on {camera}!", "I aim to misbehave! Movement on {camera}!", "Who ya gonna call! Movement on {camera}!", "Ghostbusters! Movement on {camera}!", "Slimer! Movement on {camera}!", "Zuul! Movement on {camera}!", "Vinz Clortho! Movement on {camera}!", "An unreasonable enforcement! Movement on {camera}!", "Eating a sandwich! Movement on {camera}!", "Cross the streams! Movement on {camera}!", "The afterlife! Movement on {camera}!", "Ectoplasm! Movement on {camera}!", "We're coming! Person spotted on {camera}!", "I aim to misbehave! Person spotted on {camera}!", "Who ya gonna call! Person spotted on {camera}!", "Ghostbusters! Person spotted on {camera}!", "Slimer! Person spotted on {camera}!", "Zuul! Person spotted on {camera}!", "Vinz Clortho! Person spotted on {camera}!", "An unreasonable enforcement! Person spotted on {camera}!", "Eating a sandwich! Person spotted on {camera}!", "Cross the streams! Person spotted on {camera}!", "The afterlife! Person spotted on {camera}!", "Ectoplasm! Person spotted on {camera}!", "We're coming! Alert for {camera}!", "I aim to misbehave! Alert for {camera}!", "Who ya gonna call! Alert for {camera}!", "Ghostbusters! Alert for {camera}!", "Slimer! Alert for {camera}!", "Zuul! Alert for {camera}!", "Vinz Clortho! Alert for {camera}!", "An unreasonable enforcement! Alert for {camera}!", "Eating a sandwich! Alert for {camera}!", "Cross the streams! Alert for {camera}!", "The afterlife! Alert for {camera}!", "Ectoplasm! Alert for {camera}!", "We're coming! Detection at {camera}!", "I aim to misbehave! Detection at {camera}!"], "die_hard": ["Yippee-ki-yay! Someone detected on {camera}!", "Ho ho ho! Someone detected on {camera}!", "John McClane! Someone detected on {camera}!", "Al Powell! Someone detected on {camera}!", "Nakatomi Plaza! Someone detected on {camera}!", "Die like a man! Someone detected on {camera}!", "Come out and fight! Someone detected on {camera}!", "Let's get risky! Someone detected on {camera}!", "Machine gun! Someone detected on {camera}!", "German soldier! Someone detected on {camera}!", "Hostages! Someone detected on {camera}!", "Good guy! Someone detected on {camera}!", "Yippee-ki-yay! Movement on {camera}!", "Ho ho ho! Movement on {camera}!", "John McClane! Movement on {camera}!", "Al Powell! Movement on {camera}!", "Nakatomi Plaza! Movement on {camera}!", "Die like a man! Movement on {camera}!", "Come out and fight! Movement on {camera}!", "Let's get risky! Movement on {camera}!", "Machine gun! Movement on {camera}!", "German soldier! Movement on {camera}!", "Hostages! Movement on {camera}!", "Good guy! Movement on {camera}!", "Yippee-ki-yay! Person spotted on {camera}!", "Ho ho ho! Person spotted on {camera}!", "John McClane! Person spotted on {camera}!", "Al Powell! Person spotted on {camera}!", "Nakatomi Plaza! Person spotted on {camera}!", "Die like a man! Person spotted on {camera}!", "Come out and fight! Person spotted on {camera}!", "Let's get risky! Person spotted on {camera}!", "Machine gun! Person spotted on {camera}!", "German soldier! Person spotted on {camera}!", "Hostages! Person spotted on {camera}!", "Good guy! Person spotted on {camera}!", "Yippee-ki-yay! Alert for {camera}!", "Ho ho ho! Alert for {camera}!", "John McClane! Alert for {camera}!", "Al Powell! Alert for {camera}!", "Nakatomi Plaza! Alert for {camera}!", "Die like a man! Alert for {camera}!", "Come out and fight! Alert for {camera}!", "Let's get risky! Alert for {camera}!", "Machine gun! Alert for {camera}!", "German soldier! Alert for {camera}!", "Hostages! Alert for {camera}!", "Good guy! Alert for {camera}!", "Yippee-ki-yay! Detection at {camera}!", "Ho ho ho! Detection at {camera}!"], "grinch": ["You're a mean one! Someone detected on {camera}!", "Grinch! Someone detected on {camera}!", "Grinch stole Christmas! Someone detected on {camera}!", "SantaClaus! Someone detected on {camera}!", "Maybe Christmas! Someone detected on {camera}!", "Christmas Day! Someone detected on {camera}!", "Whoville! Someone detected on {camera}!", "Max the dog! Someone detected on {camera}!", "Cindy Lou! Someone detected on {camera}!", "The Whos! Someone detected on {camera}!", "Roast beast! Someone detected on {camera}!", "Christmas Eve! Someone detected on {camera}!", "You're a mean one! Movement on {camera}!", "Grinch! Movement on {camera}!", "Grinch stole Christmas! Movement on {camera}!", "SantaClaus! Movement on {camera}!", "Maybe Christmas! Movement on {camera}!", "Christmas Day! Movement on {camera}!", "Whoville! Movement on {camera}!", "Max the dog! Movement on {camera}!", "Cindy Lou! Movement on {camera}!", "The Whos! Movement on {camera}!", "Roast beast! Movement on {camera}!", "Christmas Eve! Movement on {camera}!", "You're a mean one! Person spotted on {camera}!", "Grinch! Person spotted on {camera}!", "Grinch stole Christmas! Person spotted on {camera}!", "SantaClaus! Person spotted on {camera}!", "Maybe Christmas! Person spotted on {camera}!", "Christmas Day! Person spotted on {camera}!", "Whoville! Person spotted on {camera}!", "Max the dog! Person spotted on {camera}!", "Cindy Lou! Person spotted on {camera}!", "The Whos! Person spotted on {camera}!", "Roast beast! Person spotted on {camera}!", "Christmas Eve! Person spotted on {camera}!", "You're a mean one! Alert for {camera}!", "Grinch! Alert for {camera}!", "Grinch stole Christmas! Alert for {camera}!", "SantaClaus! Alert for {camera}!", "Maybe Christmas! Alert for {camera}!", "Christmas Day! Alert for {camera}!", "Whoville! Alert for {camera}!", "Max the dog! Alert for {camera}!", "Cindy Lou! Alert for {camera}!", "The Whos! Alert for {camera}!", "Roast beast! Alert for {camera}!", "Christmas Eve! Alert for {camera}!", "You're a mean one! Detection at {camera}!", "Grinch! Detection at {camera}!"], "the_office": ["That's what she said! Someone detected on {camera}!", "Bears. Beets. Someone detected on {camera}!", "Michael Scott! Someone detected on {camera}!", "Dunder Mifflin! Someone detected on {camera}!", "World's Best Boss! Someone detected on {camera}!", "A little stitious! Someone detected on {camera}!", "Would it be weird! Someone detected on {camera}!", "Fake! Someone detected on {camera}!", "I am not Spock! Someone detected on {camera}!", "No! Someone detected on {camera}!", "Yes! Someone detected on {camera}!", "Dundies! Someone detected on {camera}!", "That's what she said! Movement on {camera}!", "Bears. Beets. Movement on {camera}!", "Michael Scott! Movement on {camera}!", "Dunder Mifflin! Movement on {camera}!", "World's Best Boss! Movement on {camera}!", "A little stitious! Movement on {camera}!", "Would it be weird! Movement on {camera}!", "Fake! Movement on {camera}!", "I am not Spock! Movement on {camera}!", "No! Movement on {camera}!", "Yes! Movement on {camera}!", "Dundies! Movement on {camera}!", "That's what she said! Person spotted on {camera}!", "Bears. Beets. Person spotted on {camera}!", "Michael Scott! Person spotted on {camera}!", "Dunder Mifflin! Person spotted on {camera}!", "World's Best Boss! Person spotted on {camera}!", "A little stitious! Person spotted on {camera}!", "Would it be weird! Person spotted on {camera}!", "Fake! Person spotted on {camera}!", "I am not Spock! Person spotted on {camera}!", "No! Person spotted on {camera}!", "Yes! Person spotted on {camera}!", "Dundies! Person spotted on {camera}!", "That's what she said! Alert for {camera}!", "Bears. Beets. Alert for {camera}!", "Michael Scott! Alert for {camera}!", "Dunder Mifflin! Alert for {camera}!", "World's Best Boss! Alert for {camera}!", "A little stitious! Alert for {camera}!", "Would it be weird! Alert for {camera}!", "Fake! Alert for {camera}!", "I am not Spock! Alert for {camera}!", "No! Alert for {camera}!", "Yes! Alert for {camera}!", "Dundies! Alert for {camera}!", "That's what she said! Detection at {camera}!", "Bears. Beets. Detection at {camera}!"], "harry_potter": ["Mischief managed! Someone detected on {camera}!", "Expelliarmus! Someone detected on {camera}!", "Avada Kedavra! Someone detected on {camera}!", "Expecto Patronum! Someone detected on {camera}!", "Wingardium Leviosa! Someone detected on {camera}!", "Harry Potter! Someone detected on {camera}!", "Voldemort! Someone detected on {camera}!", "Dumbledore! Someone detected on {camera}!", "Hogwarts! Someone detected on {camera}!", "Quidditch! Someone detected on {camera}!", "Dobby! Someone detected on {camera}!", "I am up to no good! Movement on {camera}!", "Mischief managed! Movement on {camera}!", "Expelliarmus! Movement on {camera}!", "Avada Kedavra! Movement on {camera}!", "Expecto Patronum! Movement on {camera}!", "Wingardium Leviosa! Movement on {camera}!", "Harry Potter! Movement on {camera}!", "Voldemort! Movement on {camera}!", "Dumbledore! Movement on {camera}!", "Hogwarts! Movement on {camera}!", "Quidditch! Movement on {camera}!", "Dobby! Movement on {camera}!", "Mischief managed! Person spotted on {camera}!", "Expelliarmus! Person spotted on {camera}!", "Avada Kedavra! Person spotted on {camera}!", "Expecto Patronum! Person spotted on {camera}!", "Wingardium Leviosa! Person spotted on {camera}!", "Harry Potter! Person spotted on {camera}!", "Voldemort! Person spotted on {camera}!", "Dumbledore! Person spotted on {camera}!", "Hogwarts! Person spotted on {camera}!", "Quidditch! Person spotted on {camera}!", "Dobby! Person spotted on {camera}!", "I am up to no good! Alert for {camera}!", "Mischief managed! Alert for {camera}!", "Expelliarmus! Alert for {camera}!", "Avada Kedavra! Alert for {camera}!", "Expecto Patronum! Alert for {camera}!", "Wingardium Leviosa! Alert for {camera}!", "Harry Potter! Alert for {camera}!", "Voldemort! Alert for {camera}!", "Dumbledore! Alert for {camera}!", "Hogwarts! Alert for {camera}!", "Quidditch! Alert for {camera}!", "Dobby! Alert for {camera}!", "I am up to no good! Detection at {camera}!", "Mischief managed! Detection at {camera}!", "Expelliarmus! Detection at {camera}!", "Avada Kedavra! Detection at {camera}!"], "new_year": ["Happy New Year! Activity on {camera}.", "New year, new detections on {camera}.", "Auld lang syne! Movement on {camera}.", "Ring in the new year! {camera} alert!"], "christmas": ["Santa's coming! Activity on {camera}.", "Santa detected on {camera}!", "Jingle bells! Movement on {camera}.", "Festive cheer on {camera}!", "Ho ho ho! Detection at {camera}.", "Merry Christmas! Someone on {camera}.", "Reindeer on {camera}!", "Silent night, strange night on {camera}!"], "thanksgiving": ["Happy Thanksgiving! Activity on {camera}.", "Gobble gobble! Movement on {camera}.", "Thanksgiving detection on {camera}!", "Pie season! Someone on {camera}.", "Give thanks! {camera} alert!", "Turkey day! Movement on {camera}."], "halloween": ["Spooky! Someone on {camera}!", "Terror at {camera}! Run!", "Something evil on {camera}!", "Halloween horror! Movement on {camera}.", "Fright night! Detection at {camera}.", "Ghosts on {camera}! Be afraid!", "Nightmare on {camera}!", "Scary activity on {camera}!"], "labor_day": ["Labor Day! Activity on {camera}.", "Work's done! Movement on {camera}.", "Honor labor! Detection at {camera}.", "Happy Labor Day! {camera} alert!"], "independence_day": ["Independence Day! Activity on {camera}.", "Freedom! Movement on {camera}.", "Fireworks! Detection at {camera}.", "Yankee Doodle! {camera} alert!"], "juneteenth": ["Juneteenth! Freedom on {camera}!", "Freedom's birthday! Movement on {camera}.", "Happy Juneteenth! Detection at {camera}.", "Emancipation! Activity on {camera}."], "fathers_day": ["{father} is the greatest father! {camera} alert!", "Happy Father's Day, {father}! Movement on {camera}.", "{father} rocks dad life! {camera} detection!", "{father}, best dad ever! {camera}!", "{father}'s love knows no end! {camera}!", "{father}, dad of the year! {camera} alert!"], "pride": ["Pride! Love wins on {camera}!", "Happy Pride! Movement on {camera}.", "Pride month! Activity on {camera}.", "Love is love! {camera} detection!", "Pride parade! Someone on {camera}."], "memorial_day": ["Honor their service! Activity on {camera}.", "Memorial Day! Movement on {camera}.", "Freedom! Detection at {camera}.", "Remembering heroes! {camera} alert!"], "mothers_day": ["{mother} is the greatest mother! {camera} alert!", "Happy Mother's Day, {mother}! Movement on {camera}.", "{mother} rocks mom life! {camera} detection!", "{mother}, best mom ever! {camera}!", "{mother}'s love knows no end! {camera}!", "{mother}, mom of the year! {camera} alert!"], "st_patricks": ["Top of the morning! {camera} activity!", "Erin go bragh! Movement on {camera}.", "St. Patrick's detection on {camera}!", "Luck of the Irish! {camera} alert!"], "easter": ["He is risen! Activity on {camera}.", "Easter eggs! Movement on {camera}.", "Happy Easter! Detection at {camera}.", "Spring bunnies! Someone on {camera}."], "valentines": ["Roses are red! Movement on {camera}.", "Love is in the air! {camera}!", "Valentine detection on {camera}!", "You're adored! Activity on {camera}."], "spring": ["Spring is here! Activity on {camera}.", "Flowers bloom! Movement on {camera}.", "Spring showers! Detection at {camera}.", "Fresh air! Someone on {camera}.", "Bloom season! Activity at {camera}.", "Springtime! Movement on {camera}."], "summer": ["Summer sun! Activity on {camera}.", "Hot day! Movement on {camera}.", "Beach season! Detection at {camera}.", "Sun's out! Someone on {camera}.", "Summer fun! Activity on {camera}.", "Heat wave! Movement at {camera}."], "autumn": ["Fall leaves! Activity on {camera}.", "Autumn air! Movement on {camera}.", "Pumpkin season! Detection at {camera}.", "Crisp fall! Someone on {camera}.", "Harvest time! Activity on {camera}.", "Leaves falling! Movement on {camera}."], "winter": ["Winter wonderland! Activity on {camera}.", "Snow day! Movement on {camera}.", "Cold outside! Detection at {camera}.", "Frosty! Someone on {camera}.", "Winter chill! Activity on {camera}.", "Snowfall! Movement on {camera}."], "cyberpunk": ["Neon night! Someone on {camera}.", "Cyberpunk alert! Movement on {camera}.", "Chrome and rain! Detection at {camera}.", "Neon grid! Activity on {camera}.", "Future shock! Someone on {camera}."], "lcars": ["LCARS alert! Someone on {camera}.", "Starship console! Movement on {camera}.", "Computer! Detection at {camera}.", "LCARS: person on {camera}!", "Bridge crew! Activity on {camera}."], "pipboy_green": ["Pip-Boy scan! Someone on {camera}.", "Vault-Tec detection on {camera}!", "Pip-Boy green! Movement on {camera}.", "Rad-roach alert! {camera}!", "Wasteland scan! Activity on {camera}."], "pipboy_amber": ["Amber Pip-Boy! Someone on {camera}.", "Vault-Tec amber alert on {camera}!", "Pip-Boy amber! Movement on {camera}.", "Rad-roach amber! {camera} alert!", "Wasteland amber scan! Detection at {camera}."], "matrix": ["Wake up! Someone on {camera}.", "The Matrix! Movement on {camera}.", "Digital rain! Detection at {camera}.", "Follow the white rabbit! {camera}!", "There is no spoon! {camera} alert!"], "tron": ["The Grid! Someone on {camera}.", "Tron identity disk! Movement on {camera}.", "The grid! Detection at {camera}.", "User program! Activity on {camera}.", "Light cycle! Someone on {camera}."], "hal_9000": ["I'm sorry, Dave! Someone on {camera}.", "HAL 9000! Detection at {camera}.", "Calm and red! Movement on {camera}.", "Open the pod bay doors! {camera}!", "HAL says hello! Activity on {camera}."], "bttf_time_circuits": ["Great Scott! Time circuits on {camera}!", "88 miles per hour! Someone on {camera}.", "Time circuits! Movement on {camera}.", "Time circuit! Activity on {camera}.", "Future! Someone on {camera}."]};
const SOUND_ONLY = ["nostromo", "synthwave"];

class FrigateSpeakThemesCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement('frigate-speak-themes-card-editor');
  }

  static getStubConfig() {
    return { tts_entity: 'tts.nabu_casa_cloud', media_players: [] };
  }

  setConfig(config) {
    this.config = {
      tts_entity: config.tts_entity || 'tts.nabu_casa_cloud',
      media_players: config.media_players || [],
      camera_name: config.camera_name || 'Front Door',
      mother_name: config.mother_name || 'Andie',
      father_name: config.father_name || 'Matt',
      sound_base_url: config.sound_base_url || '/local/sounds/',
    };
    this.render();
  }

  set hass(hass) {
    this._hass = hass;
    this.syncFromHass();
  }

  render() {
    this.innerHTML = `
      <ha-card style="padding:16px;display:flex;flex-direction:column;gap:12px">
        <div style="font-size:18px;font-weight:500">Frigate Speak Themes</div>
        <label>Media player
          <select id="media-player"></select>
        </label>
        <label>TTS entity
          <select id="tts-entity"></select>
        </label>
        <label>Theme
          <select id="theme">${THEME_OPTIONS.map((t) => `<option value="${t}">${t}</option>`).join('')}</select>
        </label>
        <label>Voice
          <select id="voice">${VOICES.map((v) => `<option value="${v}">${v}</option>`).join('')}</select>
        </label>
        <label>Sample phrase
          <input id="sample" type="text" placeholder="Person detected on Front Door." style="width:100%" />
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button id="speak-sample">Speak sample</button>
          <button id="speak-random">Speak random phrase</button>
        </div>
      </ha-card>`;
    this.querySelector('#theme').addEventListener('change', (e) => {
      this.callInputSelect('input_select.frigate_speak_theme', e.target.value);
    });
    this.querySelector('#voice').addEventListener('change', (e) => {
      this.callInputSelect('input_select.frigate_speak_voice', e.target.value);
    });
    this.querySelector('#speak-sample').addEventListener('click', () => {
      const message = this.querySelector('#sample').value.trim();
      if (message) this.speak(message);
    });
    this.querySelector('#speak-random').addEventListener('click', () => this.speakRandom());
  }

  syncFromHass() {
    if (!this._hass) return;
    const theme = this._hass.states['input_select.frigate_speak_theme'];
    const voice = this._hass.states['input_select.frigate_speak_voice'];
    if (theme) this.querySelector('#theme').value = theme.state;
    if (voice) this.querySelector('#voice').value = voice.state;
    const entities = Object.values(this._hass.states);
    const mediaPlayers = entities.filter((s) => s.entity_id.startsWith('media_player.')).map((s) => s.entity_id);
    const ttsEntities = entities.filter((s) => s.entity_id.startsWith('tts.')).map((s) => s.entity_id);
    this.fillEntitySelect('media-player', mediaPlayers, this.config.media_players[0]);
    this.fillEntitySelect('tts-entity', ttsEntities, this.config.tts_entity);
  }

  fillEntitySelect(id, entityIds, preferred) {
    const select = this.querySelector(`#${id}`);
    if (!select) return;
    const signature = entityIds.join(',');
    if (select.dataset.signature !== signature) {
      select.innerHTML = entityIds.map((entityId) => `<option value="${entityId}">${entityId}</option>`).join('');
      select.dataset.signature = signature;
    }
    const current = select.value;
    const choice = entityIds.includes(current) ? current : (entityIds.includes(preferred) ? preferred : entityIds[0]);
    if (choice) select.value = choice;
  }

  callInputSelect(entityId, option) {
    this._hass.callService('input_select', 'select_option', { entity_id: entityId, option });
  }

  currentVoice() {
    const voice = this._hass.states['input_select.frigate_speak_voice'];
    return (voice && voice.state) || this.querySelector('#voice').value || VOICES[0];
  }

  currentMediaPlayers() {
    const selected = this.querySelector('#media-player').value;
    return selected ? [selected] : this.config.media_players;
  }

  currentTtsEntity() {
    return this.querySelector('#tts-entity').value || this.config.tts_entity;
  }

  currentThemeId() {
    const sensor = this._hass.states['sensor.frigate_speak_theme'];
    if (sensor) return sensor.state;
    const theme = this._hass.states['input_select.frigate_speak_theme'];
    return theme ? (LABEL_TO_ID[theme.state] || 'generic') : 'generic';
  }

  playThemeSound(themeId, callback) {
    const mediaPlayers = this.currentMediaPlayers();
    if (!mediaPlayers.length) {
      callback();
      return;
    }
    this._hass.callService('media_player', 'play_media', {
      entity_id: mediaPlayers,
      media_content_id: `${this.config.sound_base_url}${themeId}.wav`,
      media_content_type: 'audio/wav',
    });
    setTimeout(callback, 1000);
  }

  speak(message) {
    const themeId = this.currentThemeId();
    this.playThemeSound(themeId, () => {
      const voice = this.currentVoice();
      const voiceName = voice.split('-').slice(2).join('-');
      const language = voice.split('-').slice(0, 2).join('-');
      this._hass.callService('tts', 'speak', {
        entity_id: this.currentTtsEntity(),
        media_player_entity_id: this.currentMediaPlayers(),
        message,
        language,
        options: { voice: voiceName },
      });
    });
  }

  speakRandom() {
    const themeId = this.currentThemeId();
    if (SOUND_ONLY.includes(themeId)) {
      this.playThemeSound(themeId, () => {});
      return;
    }
    const phrases = PHRASES[themeId] || PHRASES.generic;
    let phrase = phrases[Math.floor(Math.random() * phrases.length)];
    phrase = phrase
      .replace(/\{camera\}/g, this.config.camera_name)
      .replace(/\{mother\}/g, this.config.mother_name)
      .replace(/\{father\}/g, this.config.father_name);
    this.speak(phrase);
  }
}

class FrigateSpeakThemesCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    this.render();
  }

  set hass(hass) {
    this._hass = hass;
    this.populateEntities();
  }

  render() {
    const c = this._config;
    this.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px">
        <label>Media players (multi-select)
          <select id="media-players" multiple size="4" style="width:100%"></select>
        </label>
        <label>TTS entity
          <select id="tts-entity" style="width:100%"></select>
        </label>
        <label>Camera name
          <input id="camera_name" type="text" value="${c.camera_name || 'Front Door'}" style="width:100%" />
        </label>
        <label>Mother name
          <input id="mother_name" type="text" value="${c.mother_name || 'Andie'}" style="width:100%" />
        </label>
        <label>Father name
          <input id="father_name" type="text" value="${c.father_name || 'Matt'}" style="width:100%" />
        </label>
        <label>Sound base URL
          <input id="sound_base_url" type="text" value="${c.sound_base_url || '/local/sounds/'}" style="width:100%" />
        </label>
      </div>`;
    this.querySelector('#tts-entity').addEventListener('change', (e) => this.updateConfig('tts_entity', e.target.value));
    this.querySelector('#media-players').addEventListener('change', (e) => {
      const value = Array.from(e.target.selectedOptions).map((o) => o.value);
      this.updateConfig('media_players', value);
    });
    ['camera_name', 'mother_name', 'father_name', 'sound_base_url'].forEach((key) => {
      this.querySelector(`#${key}`).addEventListener('change', (e) => this.updateConfig(key, e.target.value));
    });
    this.populateEntities();
  }

  populateEntities() {
    if (!this._hass) return;
    const entities = Object.values(this._hass.states);
    const mediaPlayers = entities.filter((s) => s.entity_id.startsWith('media_player.')).map((s) => s.entity_id);
    const ttsEntities = entities.filter((s) => s.entity_id.startsWith('tts.')).map((s) => s.entity_id);
    this.fillOptions('media-players', mediaPlayers, this._config.media_players || []);
    this.fillOptions('tts-entity', ttsEntities, this._config.tts_entity ? [this._config.tts_entity] : []);
  }

  fillOptions(id, entityIds, selected) {
    const select = this.querySelector(`#${id}`);
    if (!select) return;
    const signature = entityIds.join(',');
    if (select.dataset.signature !== signature) {
      select.innerHTML = entityIds.map((entityId) => `<option value="${entityId}">${entityId}</option>`).join('');
      select.dataset.signature = signature;
    }
    const selectedSet = new Set(selected);
    Array.from(select.options).forEach((option) => {
      option.selected = selectedSet.has(option.value);
    });
  }

  updateConfig(key, value) {
    const config = { ...this._config, [key]: value };
    this._config = config;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config },
      bubbles: true,
      composed: true,
    }));
  }
}

customElements.define('frigate-speak-themes-card-editor', FrigateSpeakThemesCardEditor);
customElements.define('frigate-speak-themes-card', FrigateSpeakThemesCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'frigate-speak-themes-card',
  name: 'Frigate Speak Themes',
  description: 'Change theme and voice, speak a sample or random themed phrase.',
  preview: true,
});

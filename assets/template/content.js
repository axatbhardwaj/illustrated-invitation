// Fictional sample. Edit this copy, using [English, Hindi] for translated text.
// A single language also works. Set languages to ['en'] or ['hi'].
const invitation = {
  languages: ['en', 'hi'],
  hosts: [['Mira', 'मीरा'], ['Kavi', 'कवि']],
  welcome: ['Together with our families, we invite you to our wedding',
            'परिवार सहित हम आपको अपने विवाह में सादर आमंत्रित करते हैं'],
  greeting: ['Dear family and friends,', 'प्रिय परिजनों और दोस्तों,'],
  letter: ['The garden will be full of marigolds, and the band knows our favourite songs. Come early for tea, stay late for dancing, and save us a seat beside you at dinner.',
           'बगिया गेंदे के फूलों से सजेगी और हमारे मनपसंद गीत बजेंगे। चाय पर जल्दी आइएगा, देर रात तक नाचेंगे और खाने की मेज़ पर हमारे लिए भी जगह रखिएगा।'],
  closing: ['See you beneath the lanterns.', 'दीयों की रोशनी में मिलेंगे।'],
  venue: ['The Lantern Garden', 'दीप उद्यान'],
  address: ['By the lily pond, Moonflower Lane', 'कमल के तालाब के पास, चाँदनी मार्ग'],
  directions: false, // Enable only after confirming the venue and address.
  music: '', // Optional local file, e.g. assets/song.mp3. Requires a guest click.
  // Local dates and times, in reading order. IDs become permanent links.
  events: [
    {id:'mehendi', art:'mehendi', date:'2032-04-03', time:'15:00',
     name:['Mehendi','मेहंदी'], place:['Rose courtyard','गुलाब आँगन'],
     note:['Pick a pattern and settle in for a cup of cardamom tea.',
           'अपनी पसंद का डिज़ाइन चुनिए और इलायची की चाय का आनंद लीजिए।']},
    {id:'sangeet', art:'sangeet', date:'2032-04-03', time:'19:30',
     name:['Sangeet','संगीत'], place:['Lantern pavilion','दीप मंडप'],
     note:['The cousins have been rehearsing. Join them for the last dance.',
           'भाई-बहनों ने खूब तैयारी की है। आख़िरी गाने पर हम सब साथ नाचेंगे।']},
    {id:'haldi', art:'haldi', date:'2032-04-04', time:'10:00',
     name:['Haldi','हल्दी'], place:['Mango grove','आम की बगिया'],
     note:['A little turmeric, a lot of laughter. Wear something you can wash.',
           'थोड़ी हल्दी, ढेर सारी हँसी। ऐसे कपड़े पहनिएगा जो आसानी से धुल जाएँ।']},
    {id:'phere', art:'phere', date:'2032-04-04', time:'18:00',
     name:['Phere','फेरे'], place:['Lily pond','कमल का तालाब'],
     note:['As the lamps are lit, gather close for our vows. Dinner follows.',
           'दीये जलते ही हमारे फेरों में शामिल होइए। इसके बाद साथ में भोजन करेंगे।']}
  ]
};

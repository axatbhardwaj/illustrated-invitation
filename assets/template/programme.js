// One set of content drives both editions, links, print and calendar.
const posters = {
  lanterns:'assets/opening-lanterns.webp',
  bhaat:'assets/opening-bhaat.webp', mehendi:'assets/opening-mehendi.webp',
  haldi:'assets/opening-haldi.webp', sagai:'assets/opening-sagai.webp',
  godh:'assets/opening-godh.webp', sangeet:'assets/opening-sangeet.webp',
  ghudchadhi:'assets/opening-ghudchadhi.webp', aarta:'assets/opening-aarta.webp',
  jaimala:'assets/opening-jaimala.webp', phere:'assets/opening-phere.webp'
};
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const {events, languages, hosts} = invitation;
const requested = new URLSearchParams(location.search).get('lang');
let language = languages.includes(requested) ? requested : languages[0];
const label = pair => pair[language === 'hi' ? 1 : 0];
const names = () => hosts.map(label).join(label([' & ', ' और ']));
const day = date => new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN-u-nu-latn' : 'en-GB',
  {dateStyle:'long', timeZone:'UTC'}).format(new Date(date + 'T00:00:00Z'));
const pages = new Map([['invitation',['Home','होम']],['welcome',['Letter','चिट्ठी']],
  ['itinerary',['Itinerary','कार्यक्रम']],['venue',['Venue','स्थान']]]);
const translated = all('[data-hi]').map(node => [node,[node.textContent,node.dataset.hi]]);

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

if (!events.length) throw Error('Add at least one event');
for (const [i,event] of events.entries()) {
  const {id,art,date,time} = event;
  const stamp = date + 'T' + time;
  if (!/^[a-z][a-z0-9-]*$/.test(id) || document.getElementById(id) ||
      document.getElementById('title-' + id) || !Object.hasOwn(posters,art))
    throw Error('Check event ID and artwork for ' + id);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(stamp) ||
      new Date(stamp + ':00Z').toISOString().slice(0,16) !== stamp ||
      (i && stamp < events[i-1].date + 'T' + events[i-1].time))
    throw Error('Check local date, time and event order for ' + id);
  const sheet = $('#chapter').content.firstElementChild.cloneNode(true);
  sheet.dataset.ritual = art;
  sheet.querySelector('section').id = id;
  sheet.querySelector('h2').id = 'title-' + id;
  sheet.querySelector('section').setAttribute('aria-labelledby','title-' + id);
  sheet.querySelector('img').src = posters[art];
  sheet.querySelector('.next').href = '#' + (events[i+1]?.id ?? 'itinerary');
  $('#itinerary').parentElement.before(sheet);
  pages.set(id,event.name);
}
const sections = all('main section');
const navs = [$('#rail'), $('#contents nav')];
for (const nav of navs) {
  for (const {id} of sections) {
    const link = document.createElement('a');
    link.href = '#' + id;
    nav.append(link);
  }
}

// All-day calendar entries keep local clock times in the description.
function calendar(days) {
  const escape = text => text.replace(/[\\,;]/g,'\\$&').replace(/\r\n?|\n/g,'\\n');
  const stamp = new Date().toISOString().replace(/[-:]/g,'').slice(0,15) + 'Z';
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Invitation//Programme//EN'];
  for (const [date,slots] of days) {
    const key = date.replaceAll('-','');
    const details = slots.map(e => e.time + '  ' + label(e.name) + ' · ' + label(e.place)).join('\n');
    const identity = [...hosts.map(pair => pair[0]),invitation.venue[0],date].join('|');
    const uid = Array.from(new TextEncoder().encode(identity), n=>n.toString(16).padStart(2,'0')).join('');
    lines.push('BEGIN:VEVENT','UID:'+uid+'@invitation.invalid','DTSTAMP:'+stamp,
      'DTSTART;VALUE=DATE:'+key,'SUMMARY:'+escape(names()),
      'LOCATION:'+escape(label(invitation.venue)+', '+label(invitation.address)),
      'DESCRIPTION:'+escape(details),'END:VEVENT');
  }
  lines.push('END:VCALENDAR','');
  const encoder = new TextEncoder();
  const fold = line => {
    let output = '', size = 0;
    for (const char of line) {
      const bytes = encoder.encode(char).length;
      if (size + bytes > 75) { output += '\r\n '; size = 1; }
      output += char;
      size += bytes;
    }
    return output;
  };
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.map(fold).join('\r\n'));
}

function render() {
  document.documentElement.lang = language;
  const other = language === 'en' ? 'hi' : 'en';
  $('#language').hidden = !languages.includes(other);
  $('#language').lang = other;
  $('#language').textContent = other === 'en' ? 'English' : 'हिन्दी';
  for (const [node,pair] of translated) node.textContent = label(pair);
  for (const node of all('[data-field]')) node.textContent = label(invitation[node.dataset.field]);
  for (const node of all('.signature')) node.textContent = names();
  $('#names').replaceChildren(element('span',label(hosts[0])),element('em',label(['&','और'])),
    element('span',label(hosts[1])));
  $('.print-title').textContent = names() + ' · ' + label(invitation.venue) + ', ' + label(invitation.address);
  const first = events[0].date, last = events.at(-1).date;
  $('.dates').textContent = day(first) + (first === last ? '' : ' — ' + day(last));
  const map = $('#directions');
  map.hidden = !invitation.directions;
  if (!map.hidden) map.href = 'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent(invitation.venue[0] + ', ' + invitation.address[0]);
  for (const nav of navs) {
    nav.setAttribute('aria-label', label(['Sections','अनुभाग']));
    for (const link of nav.children) link.textContent = label(pages.get(link.hash.slice(1)));
  }
  const days = new Map();
  for (const event of events) {
    const {id,date,time,name,place,note} = event;
    const find = selector => document.getElementById(id).querySelector(selector);
    find('h2').textContent = label(name);
    find('.day').textContent = day(date);
    find('.note').textContent = label(note);
    find('.where').textContent = time + ' · ' + label(place);
    find('.next').textContent = label(pages.get(find('.next').hash.slice(1))) + ' ↓';
    if (!days.has(date)) days.set(date,[]);
    days.get(date).push(event);
  }
  const schedule = $('#days');
  schedule.replaceChildren();
  for (const [date,slots] of days) {
    const group = document.createElement('article');
    group.append(element('h3',day(date)));
    for (const slot of slots) {
      const link = document.createElement('a');
      link.href = '#' + slot.id;
      link.append(element('time',slot.time),element('span',label(slot.name)),element('small',label(slot.place)));
      group.append(link);
    }
    schedule.append(group);
  }
  $('#calendar').href = calendar(days);
}
render();

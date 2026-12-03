// Temas de la conversación con IA. Los usan la app y el servidor (servidor/src/index.js).
// low: primera pregunta para A1–B1 · high: para B2 y C1.
export const TALK_MAX_TURNS = 12;
export const TALK_MAX_CHARS = 700;
export const TALK_TOPICS = [
  { id: 'you', label: 'Sobre ti', icon: 'user',
    low: 'Hello! Let’s talk about you. Where do you live, and what do you like about it?',
    high: 'Hello! Let’s start with you. What do you enjoy most about the place where you live, and is there anything you would change?' },
  { id: 'travel', label: 'Viajes', icon: 'briefcase',
    low: 'Hi! Let’s talk about holidays. Where did you go on your last holiday?',
    high: 'Hi! Let’s talk about travelling. Some people plan every detail of a trip and others prefer to improvise. Which are you, and why?' },
  { id: 'work', label: 'Estudios y trabajo', icon: 'book',
    low: 'Hello! Let’s talk about work and studies. What do you do every day?',
    high: 'Hello! Let’s talk about work and studies. What matters more in a job, doing something you love or earning a good salary?' },
  { id: 'tech', label: 'Tecnología', icon: 'bolt',
    low: 'Hi! Let’s talk about technology. What do you use your phone for?',
    high: 'Hi! Let’s talk about technology. Do you think mobile phones have made our friendships better or worse?' },
  { id: 'health', label: 'Salud y deporte', icon: 'flame',
    low: 'Hello! Let’s talk about sport. What do you do to stay healthy?',
    high: 'Hello! Let’s talk about health. Why do you think so many people find it hard to exercise regularly?' },
  { id: 'world', label: 'Medio ambiente', icon: 'target',
    low: 'Hi! Let’s talk about the environment. What do you do at home to help the planet?',
    high: 'Hi! Let’s talk about the environment. Who should do more to protect it, governments or ordinary people?' },
];
export const talkOpening = (topic, lvl) => topic[lvl >= 4 ? 'high' : 'low'];

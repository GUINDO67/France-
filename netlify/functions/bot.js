exports.handler = async (event) => {
  if (event.httpMethod !== 'POST')
    return { statusCode: 200, body: 'ok' };

  const u = JSON.parse(event.body || '{}');
  const msg = u.message || u.channel_post;

  if (msg && msg.text) {
    const m = msg.text.match(/#N(\d+)/);
    const text = m
      ? `Jeu #N${m[1]} reçu.`
      : 'Envoie un jeu : #N123 ...';

    await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        // Le reste du code n'est pas visible sur ta capture.
      }
    );
  }
};

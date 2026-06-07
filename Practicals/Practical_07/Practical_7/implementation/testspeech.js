const fs = require('fs');
const TextToSpeechV1 = require('ibm-watson/text-to-speech/v1');
const { IamAuthenticator } = require('ibm-watson/auth');

const textToSpeech = new TextToSpeechV1({
  authenticator: new IamAuthenticator({
    apikey: 'T9ZiobmpQRiDlwmUrh_Q6MxTx2pBHNlEY_lkq5GlhHz8', // Replace with your API key
  }),
  serviceUrl: 'https://api.eu-gb.text-to-speech.watson.cloud.ibm.com/instances/38d2394e-4d91-4ddb-bf13-cd15f921913a', // Replace with your service URL
});

const synthesizeParams = {
  text: 'Hello world',
  accept: 'audio/ogg;codecs=opus', // Use OGG format
  voice: 'en-US_AllisonV3Voice',
};

textToSpeech
  .synthesize(synthesizeParams)
  .then((response) => {
    return new Promise((resolve, reject) => {
      const audioStream = response.result;
      const writableStream = fs.createWriteStream('hello_world.ogg');

      audioStream.pipe(writableStream);

      audioStream.on('end', () => {
        resolve('Audio saved as hello_world.ogg');
      });

      audioStream.on('error', (error) => {
        reject(error);
      });
    });
  })
  .then((message) => {
    console.log(message);
  })
  .catch((err) => {
    console.error('Error:', err);
  });
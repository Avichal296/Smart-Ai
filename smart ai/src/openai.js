import { Models} from 'openai/resources/models.mjs';

const{configuration,openai}=require('openai');
const configuration=new configuration({ apikey:"sk-d08T6Z768MR63y45j7iPHtV487233p1Mm0mOJ10RuY1i59Z4"});
const openai = new openaiapi(configuration);

export async function sendmsgToOpenAi(message) {
    const res =await openai.createcompletion({
        model:'text-davinci-003',
        prompt:message,
        temperature: 0.7,
        max_toxen:256,
        top_p: 1,
        frequency_penalty:0,
        presense_penalty: 0

    });
    return res.data.choices[0].text;
}
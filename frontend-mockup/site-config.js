// Public destination only. Set the official bot's https://t.me/<username> URL here.
// Never put a Telegram bot token or other credentials in frontend files.
export const telegramBotUrl='';

export function getTelegramBotUrl(value=telegramBotUrl){
 try{
  const url=new URL(value);
  if(url.protocol!=='https:'||url.hostname!=='t.me'||url.port||url.username||url.password||url.search||url.hash)return '';
  if(!/^\/[A-Za-z][A-Za-z0-9_]{4,31}\/?$/.test(url.pathname)||!/bot\/?$/i.test(url.pathname))return '';
  return url.href;
 }catch{return '';}
}

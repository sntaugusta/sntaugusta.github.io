import { Aside } from '@/components/aside';
import { IStreamMessageContext } from '@/types/context/stream-message';
import { FC, InputEvent } from 'react';
import * as S from './stream-message-aside.style';

export const StreamMessageAside: FC<Pick<IStreamMessageContext['set'], 'setStateTextCode'>> = ({
  setStateTextCode,
}) => {
  const handleInputMessage = (e: InputEvent<HTMLTextAreaElement>) => {
    const { currentTarget } = e;
    setStateTextCode(
      `javascript:(t=>{let e=e=>t.querySelector(e),n=t=>e("#live-chat").contentDocument.querySelector(t),o=new InputEvent("input"),c=n("div#input");c.textContent="${encodeURIComponent(currentTarget.value)}",c.dispatchEvent(o),setTimeout(()=>{n("#send-button button").click()},100)})(document);`
    );
  };

  return (
    <Aside>
      <S.StreamAsideWrapper>
        <S.StreamAsideTitle>Mensagem</S.StreamAsideTitle>
        <S.StreamAsideMessageText placeholder="Digite sua mensage aqui..." onInput={handleInputMessage} />
      </S.StreamAsideWrapper>
    </Aside>
  );
};

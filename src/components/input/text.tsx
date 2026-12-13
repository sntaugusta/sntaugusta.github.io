import { IInput } from '@/types/components/input';
import { maskfy } from 'maskfy';
import { FC, InputEvent, useMemo, useState } from 'react';
import * as S from './text.style';

export const TextInput: FC<IInput> = (props) => {
  const { id, label, after, before, type, mask, onInput } = props;
  const [stateValue, setStateValue] = useState('');
  const attrs = useMemo(() => {
    const propsInput = (props ? { ...props } : {}) as IInput;
    ['label', 'after', 'before', 'mask'].forEach((item) => {
      delete propsInput[item as keyof IInput];
    });
    return propsInput;
  }, [props]);

  const handleInputFiled = (e: InputEvent<HTMLInputElement>) => {
    const { value } = e.currentTarget;
    const valueFinal = mask ? maskfy(value, { mask }) : value;
    setStateValue(valueFinal);
    onInput?.(e);
  };

  return (
    <S.WrapperInput>
      <S.WrapperFieldInput>
        {before}
        <S.FieldInput {...attrs} type={type} value={stateValue} onInput={handleInputFiled} />
        {after}
      </S.WrapperFieldInput>
      <S.LabelInput htmlFor={id}>{label}</S.LabelInput>
    </S.WrapperInput>
  );
};

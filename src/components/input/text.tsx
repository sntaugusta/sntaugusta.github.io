import { IInput } from '@/types/components/input';
import { FC, useMemo } from 'react';
import * as S from './text.style';

export const TextInput: FC<IInput> = (props) => {
  const { id, label, after, before } = props;
  const attrs = useMemo(() => {
    const propsInput = (props ? { ...props } : {}) as IInput;
    ['label', 'after', 'before'].forEach((item) => {
      delete propsInput[item as keyof IInput];
    });
    return propsInput;
  }, [props]);
  return (
    <S.WrapperInput>
      <S.WrapperFieldInput>
        {before}
        <S.FieldInput {...attrs} type="text" />
        {after}
      </S.WrapperFieldInput>
      <S.LabelInput htmlFor={id}>{label}</S.LabelInput>
    </S.WrapperInput>
  );
};

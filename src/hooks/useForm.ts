import { useRef, useState } from 'react';
import type { Dispatch, FormEvent, RefObject, SetStateAction } from 'react';

export type FormErrors<T> = Partial<Record<keyof T, string>>;

interface UseFormOptions<T> {
  initialValues: T;
  validate: (values: T) => FormErrors<T>;
  onSubmit: (values: T) => Promise<void> | void;
}

interface UseFormResult<T> {
  values: T;
  errors: FormErrors<T>;
  submitting: boolean;
  setValue: <K extends keyof T>(name: K, value: T[K]) => void;
  setErrors: Dispatch<SetStateAction<FormErrors<T>>>;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  formRef: RefObject<HTMLFormElement | null>;
}

export function useForm<T extends object>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>): UseFormResult<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const submittingRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const setValue = <K extends keyof T>(name: K, value: T[K]): void => {
    const next: T = { ...values, [name]: value };
    setValues(next);
    if (submitted) {
      setErrors(validate(next));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (submittingRef.current) return;
    setSubmitted(true);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const errorNames = Object.entries(nextErrors)
      .filter(([, message]) => message !== undefined)
      .map(([name]) => name);
    if (errorNames.length > 0) {
      const form = formRef.current;
      if (form !== null) {
        for (const element of Array.from(form.elements)) {
          if (!(element instanceof HTMLElement)) continue;
          const name = element.getAttribute('name');
          if (name !== null && errorNames.includes(name)) {
            element.focus();
            return;
          }
        }
      }
      return;
    }
    submittingRef.current = true;
    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return { values, errors, submitting, setValue, setErrors, handleSubmit, formRef };
}

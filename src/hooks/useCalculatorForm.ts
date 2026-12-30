import { useMemo } from 'react';
import { FormikTouched, FormikValues, useFormik } from 'formik';

type CalculatorFormOpts<V, R> = {
  initialValues: V;
  calculate: (values: V) => R;
  shouldShow: (values: V, touched: FormikTouched<V>) => boolean;
  validate: (values: V) => string[];
};

export default function useCalculatorForm<V extends FormikValues, R>({
  initialValues,
  calculate,
  shouldShow,
  validate
}: CalculatorFormOpts<V, R>) {
  const formik = useFormik<V>({ initialValues, onSubmit: () => {} });
  const { values, touched } = formik;
  const errors = useMemo<string[]>(() => {
    if (!shouldShow(values, touched)) {
      return [];
    }

    return validate(values);
  }, [values, touched, shouldShow, validate]);
  const results = useMemo<R | undefined>(() => {
    if (!shouldShow(values, touched)) {
      return undefined;
    }

    if (errors.length > 0) {
      return undefined;
    } else {
      return calculate(values);
    }
  }, [errors.length, values, touched, shouldShow, calculate]);

  return {
    formik,
    results,
    errors
  };
}

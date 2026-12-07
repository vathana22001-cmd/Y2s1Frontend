import { Controller, useForm, type FieldErrors, type Resolver } from "react-hook-form";
import { formSchema, FormType, ProductFormProps } from "./product-detail";
import { SizeRadioGroup } from "./SizeRatioGroup";

const schemaResolver: Resolver<FormType> = async (values) => {
  const result = formSchema.safeParse(values);

  if (result.success) {
    return { values: result.data, errors: {} };
  }

  const errors: FieldErrors<FormType> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof FormType;
    if (field) {
      (errors as Record<string, unknown>)[field as string] = {
        type: issue.code,
        message: issue.message,
      };
    }
  }

  return { values: {}, errors };
};

export const ProductForm = ({ hinges, selected }: ProductFormProps) => {
  const form = useForm<FormType>({
    resolver: schemaResolver,
    defaultValues: {
      color: selected?.color,
      size: selected?.size,
      quantity: selected?.quantity,
    },
  });

  function onSubmit(values: FormType) {
    console.log(values);
  }

  const sizeHinges = hinges?.size;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {sizeHinges && (
        <Controller
          control={form.control}
          name={sizeHinges.name}
          render={({ field }) => (
            <fieldset className="space-y-3">
              <legend className="text-base font-semibold">
                {sizeHinges.label}
              </legend>
              <SizeRadioGroup field={field} options={sizeHinges.options} />
            </fieldset>
          )}
        />
      )}
    </form>
  );
};
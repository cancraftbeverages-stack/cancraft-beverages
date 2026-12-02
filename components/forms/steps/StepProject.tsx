import { RadioCardGroup } from "@/components/forms/fields/RadioCardGroup";
import { TextAreaField } from "@/components/forms/fields/TextAreaField";
import {
  enquiryTypeOptions,
  projectCategoryOptions,
  projectStageOptions,
} from "@/content/enquiryOptions";
import type {
  EnquiryFieldErrors,
  EnquiryPayload,
  EnquiryType,
  ProjectStage,
} from "@/lib/enquiry/types";

type StepProjectProps = {
  enquiryType: EnquiryType;
  onEnquiryTypeChange: (type: EnquiryType) => void;
  value: EnquiryPayload["project"];
  onChange: (patch: Partial<EnquiryPayload["project"]>) => void;
  errors: EnquiryFieldErrors;
};

export function StepProject({
  enquiryType,
  onEnquiryTypeChange,
  value,
  onChange,
  errors,
}: StepProjectProps) {
  return (
    <div className="space-y-8">
      <RadioCardGroup
        legend="What can we help with?"
        name="enquiry-type"
        options={enquiryTypeOptions}
        value={enquiryType}
        onChange={(v) => onEnquiryTypeChange(v as EnquiryType)}
        required
        columns={2}
      />

      {enquiryType === "infinity" ? (
        <TextAreaField
          label="What are you looking for?"
          name="project-description"
          value={value.description}
          onChange={(v) => onChange({ description: v })}
          helperText="For example: buying for a shop or business, or distributing in your city or region."
          maxLength={1000}
          rows={4}
          error={errors["project.description"]}
        />
      ) : (
        <>
          <RadioCardGroup
            legend="What are you making?"
            helperText="Choose the closest match. Choosing a category isn't a commitment: every product is reviewed for feasibility and licensing before we confirm we can take it on."
            name="project-category"
            options={projectCategoryOptions}
            value={value.category}
            onChange={(v) => onChange({ category: v })}
            error={errors["project.category"]}
            required
            columns={3}
          />

          <RadioCardGroup
            legend="Project stage"
            name="project-stage"
            options={projectStageOptions}
            value={value.stage}
            onChange={(v) => onChange({ stage: v as ProjectStage })}
            error={errors["project.stage"]}
            required
            columns={3}
          />

          <TextAreaField
            label="Brief description or idea"
            name="project-description"
            value={value.description}
            onChange={(v) => onChange({ description: v })}
            helperText="Anything that helps us understand the product — positioning, flavour direction, what inspired it."
            maxLength={1000}
            rows={4}
          />
        </>
      )}
    </div>
  );
}

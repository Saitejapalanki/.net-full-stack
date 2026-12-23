import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nameValidator: ValidatorFn = c =>
  !c.value || (/^[A-Za-z ]+$/.test(c.value) && c.value.trim()) ? null : { name: true };

export const emailDomainValidator = (domains: string[]): ValidatorFn => c => {
  if (!c.value) return null;
  const domain = String(c.value).split('@')[1]?.toLowerCase();
  return domains.includes(domain) ? null : { emailDomain: true };
};

export const passwordStrengthValidator: ValidatorFn = c => {
  const v: string = c.value ?? '';
  if (!v) return null;
  const errors: ValidationErrors = {};
  if (v.length < 6) errors['short'] = true;
  if (!/[A-Z]/.test(v)) errors['uppercase'] = true;
  if (!/[a-z]/.test(v)) errors['lowercase'] = true;
  if (!/\d/.test(v)) errors['number'] = true;
  if (!/[^A-Za-z0-9\s]/.test(v)) errors['special'] = true;
  if (/\s/.test(v)) errors['whitespace'] = true;
  return Object.keys(errors).length ? errors : null;
};

export const passwordMatchValidator: ValidatorFn = (group: AbstractControl) => {
  const { password, confirmPassword } = group.value;
  return confirmPassword && password !== confirmPassword ? { passwordMismatch: true } : null;
};

export const minimumAgeValidator = (age: number): ValidatorFn => c => {
  if (!c.value) return null;
  const latest = new Date();
  latest.setFullYear(latest.getFullYear() - age);
  return new Date(c.value + 'T00:00') <= latest ? null : { minimumAge: true };
};

export const usernameValidator: ValidatorFn = c =>
  !c.value || /^[A-Za-z]\w*$/.test(c.value) ? null : { username: true };

export const uniqueSkillsValidator: ValidatorFn = c => {
  const names = (c as FormArray).getRawValue()
    .map((s: { name: string }) => (s.name ?? '').trim().toLowerCase()).filter(Boolean);
  return new Set(names).size === names.length ? null : { duplicateSkill: true };
};

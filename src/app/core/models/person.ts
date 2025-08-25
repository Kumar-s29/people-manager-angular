export interface Person {
  id?: number;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other" | string;
  mobile: string;
}

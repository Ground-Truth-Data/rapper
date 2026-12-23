/** A person's name. Only a name pill draws it: whatever draws text takes PlainText, which refuses one. */
export type PersonName = string & { readonly person: true };
export type PlainText = string & { readonly person?: never };

/** Every name is made here, from the row that stores it. */
export const personName = (name: string) => name as PersonName;

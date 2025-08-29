export type UserWithToken = {
  id: string;
  name: string;
  token: string;
};

export const Users: UserWithToken[] = [
  {
    id: 'user1',
    name: 'Test 1',
    token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoidXNlcjEifQ.tniCFINYGZvAEqpO9LZ_IxLqaQqN1PBmXUpJ47bG-Qc',
  },
  {
    id: 'user2',
    name: 'Test 2',
    token:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoidXNlcjIifQ.yo63XNPOoD76yd2UxDiaHiR_zKM6GEuzmv-xK4f60Po',
  },
];

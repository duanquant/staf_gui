import jwt_decode from 'jwt-decode';
export function decode(token: string) {
  const decoded = jwt_decode(token);
  localStorage.setItem('userDetails', JSON.stringify(decoded));
}

export function formatRelativeTime(dateString: string) {
  if (!dateString) return '';

  // SQLite CURRENT_TIMESTAMP generates dates like '2023-10-01 12:00:00' in UTC.
  // We convert it to a valid ISO format with 'Z' so JS parses it as UTC.
  const parsedString = dateString.includes('T') || dateString.endsWith('Z') 
    ? dateString 
    : dateString.replace(' ', 'T') + 'Z';
    
  const date = new Date(parsedString);
  const now = new Date();
  
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Agora mesmo';
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `Há ${diffInMinutes} minuto${diffInMinutes > 1 ? 's' : ''}`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `Há ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) return `Há ${diffInDays} dia${diffInDays > 1 ? 's' : ''}`;
  
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) return `Há ${diffInMonths} mês${diffInMonths > 1 ? 'es' : ''}`;
  
  const diffInYears = Math.floor(diffInDays / 365);
  return `Há ${diffInYears} ano${diffInYears > 1 ? 's' : ''}`;
}

export function formatName(fullName: string) {
  if (!fullName) return '';
  const parts = fullName.trim().split(' ');
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1]}`;
}

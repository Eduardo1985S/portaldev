// Traduz erros do Supabase Auth para mensagens honestas em português,
// sem vazar detalhe interno e sem confirmar existência de conta onde
// isso seria risco (login continua genérico para credencial inválida).

type AuthErrorLike = {
  message?: string;
  status?: number;
  code?: string;
} | null | undefined;

const RATE_LIMIT = 'Muitas tentativas agora. Aguarde alguns minutos e tente de novo.';
const WEAK_PASSWORD =
  'Essa senha é fraca ou já apareceu em vazamentos. Escolha uma senha com pelo menos 8 caracteres, evitando sequências óbvias (como 12345678) e senhas já usadas em outros sites.';
const INVALID_EMAIL = 'Confira o e-mail digitado: ele parece inválido.';
const ALREADY_REGISTERED =
  'Não foi possível concluir o cadastro com esse e-mail. Se você já tem conta, tente entrar ou use "Esqueci minha senha".';
const EMAIL_NOT_CONFIRMED =
  'Seu e-mail ainda não foi confirmado. Abra o link de confirmação que enviamos para sua caixa de entrada (confira também o spam) ou fale com o professor.';

function haystack(error: AuthErrorLike): string {
  return `${error?.code ?? ''} ${error?.message ?? ''}`.toLowerCase();
}

export function isRateLimitError(error: AuthErrorLike): boolean {
  return error?.status === 429 || haystack(error).includes('rate limit');
}

export function signUpErrorMessage(error: AuthErrorLike): string {
  const text = haystack(error);
  if (isRateLimitError(error)) return RATE_LIMIT;
  if (
    text.includes('weak') ||
    text.includes('pwned') ||
    text.includes('password should') ||
    text.includes('password is too')
  ) {
    return WEAK_PASSWORD;
  }
  if (
    text.includes('already registered') ||
    text.includes('already exists') ||
    text.includes('user_already_exists') ||
    text.includes('email_exists')
  ) {
    return ALREADY_REGISTERED;
  }
  if (
    text.includes('invalid email') ||
    text.includes('email_address_invalid') ||
    text.includes('unable to validate email')
  ) {
    return INVALID_EMAIL;
  }
  return 'Não foi possível cadastrar. Confira os dados ou tente entrar.';
}

export function loginErrorMessage(error: AuthErrorLike): string {
  const text = haystack(error);
  if (isRateLimitError(error)) return RATE_LIMIT;
  if (text.includes('email not confirmed') || text.includes('email_not_confirmed')) {
    return EMAIL_NOT_CONFIRMED;
  }
  if (text.includes('invalid email') || text.includes('email_address_invalid')) {
    return INVALID_EMAIL;
  }
  return 'E-mail ou senha inválidos.';
}

export { RATE_LIMIT as RATE_LIMIT_MESSAGE };

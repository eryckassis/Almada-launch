import { launchConfig } from "@/features/launch/data/launch.data";

export async function subscribeToLaunch(email: string): Promise<void> {
  const endpoint = launchConfig.subscriptionEndpoint;

  if (!endpoint) {
    throw new Error("As inscrições estarão disponíveis em breve.");
  }

  let response: Response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });
  } catch {
    throw new Error("Não foi possível conectar. Tente novamente em instantes.");
  }

  if (!response.ok) {
    throw new Error("Não foi possível cadastrar seu e-mail. Tente novamente.");
  }
}

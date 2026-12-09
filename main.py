
import os
from openai import OpenAI

api_key = os.getenv("NVIDIA_API_KEY")

if not api_key:
    raise ValueError("NVIDIA_API_KEY não configurada!")

client = OpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=api_key
)

print("================================")
print("       NEMOTRON 3 ULTRA")
print("================================")
print("Digite 'sair' para encerrar.\n")

messages = [
    {
        "role": "system",
        "content": "Você é um assistente especialista em programação, tecnologia e automação. Responda em português."
    }
]

while True:
    pergunta = input("\nVocê: ")

    if pergunta.lower() in ["sair", "exit", "quit"]:
        print("Encerrando...")
        break

    messages.append({
        "role": "user",
        "content": pergunta
    })

    try:
        response = client.chat.completions.create(
            model="nvidia/nemotron-3-ultra-550b-a55b",
            messages=messages,
            temperature=1,
            top_p=0.95,
            max_tokens=4096,
            extra_body={
                "chat_template_kwargs": {
                    "enable_thinking": True
                }
            }
        )

        resposta = response.choices[0].message.content

        print("\nNemotron:", resposta)

        messages.append({
            "role": "assistant",
            "content": resposta
        })

    except Exception as e:
        print(f"\nErro na API: {e}")

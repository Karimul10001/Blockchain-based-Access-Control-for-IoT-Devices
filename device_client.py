import time
import json
import requests
import paho.mqtt.client as mqtt


BACKEND = 'http://localhost:3000'
DEVICE_ID = 'device-001'
DEVICE_ADDR = '0xDEADBEEF00000000000000000000000000000001' # pretend on-chain address representing device owner (optional)


# --- Step 1: Request capability (in real life the device identity could be a wallet signature) ---
resp = requests.post(BACKEND + '/issue', json={
'grantee': DEVICE_ADDR,
'resource': DEVICE_ID,
'validSeconds': 3600
})
print('Issue response:', resp.json())


# NOTE: server returns txHash. In a complete system we would parse events and get tokenId. For demo, assume admin returns tokenId 1.
TOKEN_ID = 1


# --- Step 2: Connect to MQTT and present token in a topic or as a message header ---
MQTT_BROKER = 'localhost'
MQTT_PORT = 1883
TOPIC = f'devices/{DEVICE_ID}/commands'


client = mqtt.Client()


def on_connect(client, userdata, flags, rc):
print('Connected', rc)
# subscribe to responses
client.subscribe(f'devices/{DEVICE_ID}/responses')


def on_message(client, userdata, msg):
print('Message', msg.topic, msg.payload)


client.on_connect = on_connect
client.on_message = on_message


client.connect(MQTT_BROKER, MQTT_PORT)
client.loop_start()


# publish a token-authenticated message
payload = {
'tokenId': TOKEN_ID,
'from': DEVICE_ADDR,
'payload': 'turn_on'
}
client.publish(TOPIC, json.dumps(payload))


time.sleep(2)
client.loop_stop()
client.disconnect()
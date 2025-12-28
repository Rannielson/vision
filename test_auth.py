
import urllib.request
import json
import urllib.error

base_url = "http://localhost:3000/api"

def test():
    # 1. Login
    print("Logging in...")
    login_payload = json.dumps({"login": "admin@vision.com", "password": "password"}).encode('utf-8')
    req = urllib.request.Request(f"{base_url}/auth/login", data=login_payload, headers={'Content-Type': 'application/json'})
    
    try:
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            token = data.get("token")
            if not token:
                print("No token received")
                print(data)
                return
            print(f"Token received. Length: {len(token)}")
    except urllib.error.HTTPError as e:
        print(f"Login failed: {e.code}")
        print(e.read().decode('utf-8'))
        return
    except Exception as e:
        print(f"Login error: {e}")
        return
    
    # 2. Create Tenant
    print("Creating Tenant...")
    tenant_payload = json.dumps({
        "name": "Test Tenant Auth", 
        "document": "99988877766655", 
        "status": "ACTIVE"
    }).encode('utf-8')
    
    req_tenant = urllib.request.Request(
        f"{base_url}/admin/tenants", 
        data=tenant_payload, 
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json"
        }
    )
    
    try:
        with urllib.request.urlopen(req_tenant) as response:
            print(f"Create Tenant Status: {response.getcode()}")
            print(response.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        print(f"Create Tenant Failed: {e.code}")
        print(e.read().decode('utf-8'))
    except Exception as e:
        print(f"Create Tenant error: {e}")

if __name__ == "__main__":
    test()


/**
 * Mock encryption service for demonstration purposes.
 * 
 * Encryption is the process of transforming readable data (plaintext) 
 * into an unreadable format (ciphertext) using an algorithm and a key, 
 * so that only authorized parties can read it.
 * 
 * Decryption is the reverse process, converting ciphertext back into 
 * plaintext using the appropriate key.
 * 
 * For this mock implemntation of encryption, we use base64 encoding to
 * simulate encryption and base64 decoding to simulate decryption.
 * 
 * Note that this is NOT secure encryption and should not be used in prod. 
 * Using base64 in this example is called encoding, and it is a easy and quick way of cyphering data. 
 * 
 * We used an interface to define the contract for encryption services,
 * allowing for easy replacement with a real encryption service in the future without having to change the
 * rest of the application code.
 * 
 */



interface EncryptionService{
    encrypt(data: string): string;
    decrpyt(data: string): string;
}

export class MockEncryption implements EncryptionService {

    constructor(){}

    encrypt(data: string): string {
        return btoa(data); // Simple base64 encoding as mock encryption
    }

    decrpyt(data: string): string {
        return atob(data); // Simple base64 decoding as mock decryption
    }
}
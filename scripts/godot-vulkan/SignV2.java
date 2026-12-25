import com.android.apksig.ApkSigner;
import java.io.*; import java.security.*; import java.security.cert.*; import java.util.*;
public class SignV2 {
  public static void main(String[] a) throws Exception {
    char[] pw = "android".toCharArray();
    KeyStore ks = KeyStore.getInstance("JKS");
    try (FileInputStream in = new FileInputStream(a[0])) { ks.load(in, pw); }
    PrivateKey key = (PrivateKey) ks.getKey(a[1], pw);
    List<X509Certificate> certs = new ArrayList<>();
    for (java.security.cert.Certificate c : ks.getCertificateChain(a[1])) certs.add((X509Certificate) c);
    ApkSigner.SignerConfig sc = new ApkSigner.SignerConfig.Builder("CERT", key, certs).build();
    new ApkSigner.Builder(Collections.singletonList(sc))
      .setInputApk(new File(a[2])).setOutputApk(new File(a[3]))
      .setV1SigningEnabled(true).setV2SigningEnabled(true).build().sign();
    System.out.println("signed v1+v2: " + a[3]);
  }
}

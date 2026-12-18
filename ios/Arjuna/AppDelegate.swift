import UIKit
import React
import React_RCTAppDelegate

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    guard let bundleURL = URL(string: "http://localhost:8081/index.bundle?platform=ios&dev=true&lazy=true&minify=false") else {
      fatalError("Could not build Metro bundle URL")
    }
    guard let bridge = RCTBridge(bundleURL: bundleURL, moduleProvider: nil, launchOptions: launchOptions) else {
      fatalError("Could not create RCTBridge")
    }
    let rootView = RCTRootView(bridge: bridge, moduleName: "Arjuna", initialProperties: nil)
    // Brand midnight (#06111F), matching the launch screen and the first frame
    // of the opening sequence. systemBackground resolves to white in light mode,
    // which flashed a full white screen between the launch screen and the first
    // JS frame — jarring ahead of a sequence that opens on near-black.
    rootView.backgroundColor = UIColor(
      red: 6.0 / 255.0, green: 17.0 / 255.0, blue: 31.0 / 255.0, alpha: 1.0)

    let rootViewController = UIViewController()
    rootViewController.view = rootView

    window = UIWindow(frame: UIScreen.main.bounds)
    window?.rootViewController = rootViewController
    window?.makeKeyAndVisible()

    return true
  }
}

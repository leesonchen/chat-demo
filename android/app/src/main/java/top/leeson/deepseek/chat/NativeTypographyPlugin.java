package top.leeson.deepseek.chat;

import android.content.res.Configuration;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "NativeTypography")
public class NativeTypographyPlugin extends Plugin {
    @PluginMethod
    public void getFontScale(PluginCall call) {
        call.resolve(fontScale(getContext().getResources().getConfiguration()));
    }

    @Override
    protected void handleOnConfigurationChanged(Configuration config) {
        notifyListeners("fontScaleChange", fontScale(config));
    }

    private JSObject fontScale(Configuration config) {
        return new JSObject().put("scale", config.fontScale);
    }
}

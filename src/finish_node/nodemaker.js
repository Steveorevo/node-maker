module.exports = function(RED) {
    function {{node_name}}(config) {
        RED.nodes.createNode(this,config);
        var node = this;
        {{{runtimecode}}}
    }
    RED.nodes.registerType('{{node_name}}', {{node_name}});
{{{modulecode}}}
}

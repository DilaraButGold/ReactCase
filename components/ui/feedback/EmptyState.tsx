import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
    message: string;
    subMessage?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
    message,
    subMessage
}) => {
    return (
        <View style={styles.container}>
            <Text style={styles.message}>{message}</Text>
            {subMessage && (
                <Text style={styles.subMessage}>{subMessage}</Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 40,
    },
    message: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#666',
        marginBottom: 8,
        textAlign: 'center',
    },
    subMessage: {
        fontSize: 14,
        color: '#999',
        textAlign: 'center',
    },
});